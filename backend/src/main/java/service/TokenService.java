package service;

import io.smallrye.jwt.build.Jwt;
import jakarta.enterprise.context.ApplicationScoped;
import model.User;
import io.smallrye.jwt.auth.principal.JWTParser;
import io.smallrye.jwt.auth.principal.ParseException;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.HashSet;
import java.util.Set;
import jakarta.inject.Inject;

@ApplicationScoped
public class TokenService {
    @Inject
    JWTParser jwtParser;

    public String generateToken(User user) {
        Set<String> roles = new HashSet<>();
        roles.add(user.getRole());

        Instant now = Instant.now();
        Instant expiration = now.plus(2, ChronoUnit.HOURS);

        return Jwt.issuer("http://localhost:8080")
                .upn(user.getMail())
                .groups(roles)
                .expiresAt(expiration)
                .sign();
    }

    public String extractEmailFromToken(String token) {
        try {
            var jwt = jwtParser.parse(token);

            return jwt.getClaim("upn");
        } catch (ParseException e) {
            throw new RuntimeException("Invalid token", e);
        }
    }
}
