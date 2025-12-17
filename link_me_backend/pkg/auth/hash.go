package auth

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
)

// HashToken hashes a raw token for DB storage.
// We use HMAC-SHA256 keyed by JWTSecret so token hashes can't be rainbowed offline.
func HashToken(token string) string {
	mac := hmac.New(sha256.New, JWTSecret)
	_, _ = mac.Write([]byte(token))
	return hex.EncodeToString(mac.Sum(nil))
}


