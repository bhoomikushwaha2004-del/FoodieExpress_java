package com.example.demo.security;

import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.stereotype.Component;

import com.example.demo.model.User;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.UnsupportedJwtException;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.security.SignatureException;

@Component
public class JwtTokenUtil {

    private final String jwtSecret = "YhPCzFiJ5rYtjDgASrOBsUS9r05ZK8pR7bIbhVR7ZIs="; 
    private final SecretKey key = Keys.hmacShaKeyFor(Decoders.BASE64.decode(jwtSecret));
    private final String jwtIssuer = "foodieexpress.com";

    // ⭐ Generate JWT token
    public String generateToken(User user) {
        return Jwts.builder()
                .setSubject(user.getEmail()) // email is username
                .setIssuer(jwtIssuer)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + (60 * 60 * 1000))) // 1 hour
                .signWith(key)
                .compact();
    }

    // ⭐ Extract username (email)
    public String getUsername(String token) {
        Claims claims = Jwts.parser()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody();
        return claims.getSubject();
    }

    // ⭐ Validate token
    public boolean validate(String token) {
        try {
            Jwts.parser().setSigningKey(key).build().parseClaimsJws(token);
            return true;
        } catch (SignatureException e) { System.out.println("Invalid Signature: " + e.getMessage()); }
        catch (MalformedJwtException e) { System.out.println("Malformed Token: " + e.getMessage()); }
        catch (ExpiredJwtException e) { System.out.println("Expired Token: " + e.getMessage()); }
        catch (UnsupportedJwtException e) { System.out.println("Unsupported Token: " + e.getMessage()); }
        catch (IllegalArgumentException e) { System.out.println("Claims empty: " + e.getMessage()); }
        return false;
    }
}
