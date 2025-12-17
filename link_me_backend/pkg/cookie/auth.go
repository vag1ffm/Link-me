package cookie

import (
	"net/http"
	"os"

	"link-me-backend/pkg/auth"
)

const (
	AccessTokenCookieName  = "access_token"
	RefreshTokenCookieName = "refresh_token"

	// Должны совпадать с TTL токенов в token.go
	AccessTokenTTL  = auth.AccessTokenTTL
	RefreshTokenTTL = auth.RefreshTokenTTL
)

func cookiePolicy() (secure bool, sameSite http.SameSite) {
	secure = os.Getenv("COOKIE_SECURE") == "true"
	if secure {
		// SameSite=None requires Secure=true in modern browsers.
		return true, http.SameSiteNoneMode
	}
	// Dev-friendly default for http://localhost
	return false, http.SameSiteLaxMode
}

// SetAuthCookies устанавливает access и refresh токены как HTTP cookies
func SetAuthCookies(w http.ResponseWriter, accessToken, refreshToken string) {
	secure, sameSite := cookiePolicy()
	http.SetCookie(w, &http.Cookie{
		Name:     AccessTokenCookieName,
		Value:    accessToken,
		Path:     "/",
		HttpOnly: true,
		SameSite: sameSite,
		Secure:   secure,
		MaxAge:   int(AccessTokenTTL.Seconds()),
	})

	http.SetCookie(w, &http.Cookie{
		Name:     RefreshTokenCookieName,
		Value:    refreshToken,
		Path:     "/",
		HttpOnly: true,
		SameSite: sameSite,
		Secure:   secure,
		MaxAge:   int(RefreshTokenTTL.Seconds()),
	})
}

// ClearAuthCookies удаляет cookies, например при logout
func ClearAuthCookies(w http.ResponseWriter) {
	secure, sameSite := cookiePolicy()
	http.SetCookie(w, &http.Cookie{
		Name:     AccessTokenCookieName,
		Value:    "",
		Path:     "/",
		HttpOnly: true,
		SameSite: sameSite,
		MaxAge:   -1,
		Secure:   secure,
	})

	http.SetCookie(w, &http.Cookie{
		Name:     RefreshTokenCookieName,
		Value:    "",
		Path:     "/",
		HttpOnly: true,
		SameSite: sameSite,
		MaxAge:   -1,
		Secure:   secure,
	})
}
