#!/bin/bash

BASE_URL="http://localhost:8080/api/v1"
COOKIE_FILE="/tmp/test_cookies.txt"

echo "🧪 Testing Auth API"
echo "==================="
echo ""

# Test 1: Registration
echo "1️⃣ Testing Registration..."
REGISTER_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser'$(date +%s)'","email":"test'$(date +%s)'@example.com","password":"password123"}' \
  -c "$COOKIE_FILE" \
  -w "\nHTTP_CODE:%{http_code}")

HTTP_CODE=$(echo "$REGISTER_RESPONSE" | grep -o "HTTP_CODE:[0-9]*" | cut -d: -f2)
BODY=$(echo "$REGISTER_RESPONSE" | sed 's/HTTP_CODE:.*//')

if [ "$HTTP_CODE" = "200" ]; then
  echo "✅ Registration successful"
  echo "$BODY" | head -c 200
  echo ""
else
  echo "❌ Registration failed (HTTP $HTTP_CODE)"
  echo "$BODY"
fi
echo ""

# Test 2: Login
echo "2️⃣ Testing Login..."
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"test'$(date +%s)'@example.com","password":"password123"}' \
  -c "$COOKIE_FILE" \
  -w "\nHTTP_CODE:%{http_code}")

HTTP_CODE=$(echo "$LOGIN_RESPONSE" | grep -o "HTTP_CODE:[0-9]*" | cut -d: -f2)
BODY=$(echo "$LOGIN_RESPONSE" | sed 's/HTTP_CODE:.*//')

if [ "$HTTP_CODE" = "200" ]; then
  echo "✅ Login successful"
  echo "$BODY" | head -c 200
  echo ""
else
  echo "❌ Login failed (HTTP $HTTP_CODE)"
  echo "$BODY"
fi
echo ""

# Test 3: Logout (with cookie)
echo "3️⃣ Testing Logout..."
LOGOUT_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/logout" \
  -H "Content-Type: application/json" \
  -b "$COOKIE_FILE" \
  -w "\nHTTP_CODE:%{http_code}")

HTTP_CODE=$(echo "$LOGOUT_RESPONSE" | grep -o "HTTP_CODE:[0-9]*" | cut -d: -f2)
BODY=$(echo "$LOGOUT_RESPONSE" | sed 's/HTTP_CODE:.*//')

if [ "$HTTP_CODE" = "200" ]; then
  echo "✅ Logout successful"
  echo "$BODY"
else
  echo "❌ Logout failed (HTTP $HTTP_CODE)"
  echo "$BODY"
fi
echo ""

# Cleanup
rm -f "$COOKIE_FILE"

echo "==================="
echo "✅ Testing complete!"

