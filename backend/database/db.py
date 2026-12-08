import sqlite3
import json
import hashlib
import secrets
from pathlib import Path
from datetime import datetime, timezone

BASE_DIR = Path(__file__).resolve().parent.parent
DATABASE_PATH = BASE_DIR / "reca_ai.db"


def get_connection():
    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    connection = get_connection()
    cursor = connection.cursor()

    # 1. Users table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    """)

    # 2. Resumes table (preserves existing schema)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS resumes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            filename TEXT NOT NULL,
            file_type TEXT NOT NULL,
            resume_data TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    """)

    # Safely add user_id and is_public columns if they don't exist yet
    existing_cols = [
        row["name"] for row in cursor.execute("PRAGMA table_info(resumes)").fetchall()
    ]
    if "user_id" not in existing_cols:
        cursor.execute("ALTER TABLE resumes ADD COLUMN user_id INTEGER")
    if "is_public" not in existing_cols:
        cursor.execute("ALTER TABLE resumes ADD COLUMN is_public INTEGER DEFAULT 1")

    # 3. Avatar preferences & script table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS avatar_preferences (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER UNIQUE,
            avatar TEXT NOT NULL,
            language TEXT NOT NULL,
            voice TEXT NOT NULL,
            script TEXT,
            updated_at TEXT NOT NULL
        )
    """)

    connection.commit()
    connection.close()


# --- Auth Helpers (uses Python stdlib, no extra packages needed) ---

def hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 100_000)
    return f"{salt}${dk.hex()}"


def verify_password(password: str, stored_hash: str) -> bool:
    try:
        salt, key_hex = stored_hash.split("$")
        dk = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 100_000)
        return secrets.compare_digest(dk.hex(), key_hex)
    except ValueError:
        return False


def create_user(name: str, email: str, password: str):
    connection = get_connection()
    cursor = connection.cursor()
    try:
        cursor.execute(
            """
            INSERT INTO users (name, email, password_hash, created_at)
            VALUES (?, ?, ?, ?)
            """,
            (
                name.strip(),
                email.strip().lower(),
                hash_password(password),
                datetime.now(timezone.utc).isoformat(),
            ),
        )
        user_id = cursor.lastrowid
        connection.commit()
        return {"id": user_id, "name": name.strip(), "email": email.strip().lower()}
    except sqlite3.IntegrityError:
        return None
    finally:
        connection.close()


def authenticate_user(email: str, password: str):
    connection = get_connection()
    cursor = connection.cursor()
    record = cursor.execute(
        "SELECT * FROM users WHERE email = ?", (email.strip().lower(),)
    ).fetchone()
    connection.close()

    if record is None or not verify_password(password, record["password_hash"]):
        return None

    return {"id": record["id"], "name": record["name"], "email": record["email"]}


# --- Resume Functions ---

def save_resume(filename, file_type, resume_data, user_id=None):
    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute(
        """
        INSERT INTO resumes (filename, file_type, resume_data, created_at, user_id, is_public)
        VALUES (?, ?, ?, ?, ?, 1)
        """,
        (
            filename,
            file_type,
            json.dumps(resume_data),
            datetime.now(timezone.utc).isoformat(),
            user_id,
        ),
    )
    resume_id = cursor.lastrowid
    connection.commit()
    connection.close()
    return resume_id


def _format_resume(record):
    if record is None:
        return None
    return {
        "id": record["id"],
        "user_id": record["user_id"],
        "filename": record["filename"],
        "file_type": record["file_type"],
        "resume_data": json.loads(record["resume_data"]),
        "is_public": bool(record["is_public"] if record["is_public"] is not None else 1),
        "created_at": record["created_at"],
    }


def get_resume(resume_id: int):
    connection = get_connection()
    record = connection.execute(
        "SELECT * FROM resumes WHERE id = ?", (resume_id,)
    ).fetchone()
    connection.close()
    return _format_resume(record)


def get_latest_resume(user_id=None):
    connection = get_connection()
    if user_id is not None:
        record = connection.execute(
            "SELECT * FROM resumes WHERE user_id = ? ORDER BY id DESC LIMIT 1",
            (user_id,),
        ).fetchone()
        if record is None:
            record = connection.execute(
                "SELECT * FROM resumes ORDER BY id DESC LIMIT 1"
            ).fetchone()
    else:
        record = connection.execute(
            "SELECT * FROM resumes ORDER BY id DESC LIMIT 1"
        ).fetchone()
    connection.close()
    return _format_resume(record)


def update_resume(resume_id: int, resume_data: dict):
    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute(
        "UPDATE resumes SET resume_data = ? WHERE id = ?",
        (json.dumps(resume_data), resume_id),
    )
    updated = cursor.rowcount > 0
    connection.commit()
    connection.close()
    return updated


def set_resume_visibility(resume_id: int, is_public: bool):
    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute(
        "UPDATE resumes SET is_public = ? WHERE id = ?",
        (1 if is_public else 0, resume_id),
    )
    updated = cursor.rowcount > 0
    connection.commit()
    connection.close()
    return updated


# --- Avatar Preferences & Script Functions ---

def save_avatar_preferences(user_id: int, avatar: str, language: str, voice: str, script: str = None):
    connection = get_connection()
    cursor = connection.cursor()
    existing = cursor.execute(
        "SELECT id, script FROM avatar_preferences WHERE user_id = ?", (user_id,)
    ).fetchone()

    now = datetime.now(timezone.utc).isoformat()
    if existing:
        final_script = script if script is not None else existing["script"]
        cursor.execute(
            """
            UPDATE avatar_preferences
            SET avatar = ?, language = ?, voice = ?, script = ?, updated_at = ?
            WHERE user_id = ?
            """,
            (avatar, language, voice, final_script, now, user_id),
        )
    else:
        cursor.execute(
            """
            INSERT INTO avatar_preferences (user_id, avatar, language, voice, script, updated_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (user_id, avatar, language, voice, script, now),
        )

    connection.commit()
    connection.close()
    return get_avatar_preferences(user_id)


def get_avatar_preferences(user_id: int):
    connection = get_connection()
    record = connection.execute(
        "SELECT * FROM avatar_preferences WHERE user_id = ?", (user_id,)
    ).fetchone()
    connection.close()

    if record is None:
        return None

    return {
        "user_id": record["user_id"],
        "avatar": record["avatar"],
        "language": record["language"],
        "voice": record["voice"],
        "script": record["script"],
        "updated_at": record["updated_at"],
    }