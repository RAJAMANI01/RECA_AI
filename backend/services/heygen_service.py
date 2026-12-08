import os
import urllib.request
import json
from dotenv import load_dotenv

load_dotenv()

HEYGEN_API_KEY = os.getenv("HEYGEN_API_KEY")


def generate_avatar_video(script: str, avatar: str = "neutral", voice: str = "professional") -> dict:
    """
    Generates an AI avatar video via HeyGen if HEYGEN_API_KEY is configured in .env.
    Otherwise returns a clean demo-mode response so the frontend preview works without errors.
    """
    if not HEYGEN_API_KEY:
        return {
            "status": "demo_mode",
            "video_url": None,
            "message": "HEYGEN_API_KEY not configured. Running in visual preview mode.",
        }

    # Optional live HeyGen v2 call when API key is provided
    url = "https://api.heygen.com/v2/video/generate"
    payload = {
        "video_inputs": [
            {
                "character": {"type": "avatar", "avatar_id": avatar},
                "voice": {"type": "text", "input_text": script},
            }
        ],
        "dimension": {"width": 1280, "height": 720},
    }

    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "X-Api-Key": HEYGEN_API_KEY,
            "Content-Type": "application/json",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=20) as res:
            data = json.loads(res.read().decode("utf-8"))
            return {
                "status": "processing",
                "video_id": data.get("data", {}).get("video_id"),
                "video_url": None,
                "message": "Avatar video generation started.",
            }
    except Exception as error:
        return {
            "status": "error",
            "video_url": None,
            "message": f"HeyGen request failed: {str(error)}",
        }