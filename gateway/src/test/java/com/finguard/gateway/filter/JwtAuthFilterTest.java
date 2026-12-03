package com.finguard.gateway.filter;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.mock.http.server.reactive.MockServerHttpRequest;
import org.springframework.mock.web.server.MockServerWebExchange;
import org.springframework.test.util.ReflectionTestUtils;
import reactor.core.publisher.Mono;

import java.util.Date;
import java.util.List;
import java.util.concurrent.atomic.AtomicReference;

import static org.junit.jupiter.api.Assertions.*;

public class JwtAuthFilterTest {

    private JwtAuthFilter filter;

    @BeforeEach
    void setUp() {
        filter = new JwtAuthFilter();
        ReflectionTestUtils.setField(
                filter,
                "secretKeyString",
                "dGhlLXN1cGVyLXNlY3JldC1maW5ndWFyZC1haS1hcGktZ2F0ZXdheS1rZXktMjU2LWJpdHMtZXhhbXBsZQ=="
        );
    }

    private String issueToken(String subject, List<String> roles, long ttlMs) {
        return Jwts.builder()
                .subject(subject)
                .claim("roles", roles)
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + ttlMs))
                .signWith(filter.getSigningKey(), Jwts.SIG.HS256)
                .compact();
    }

    @Test
    void acceptsValidJwtAndPropagatesIdentityHeaders() {
        String token = issueToken("analyst@finguard.com", List.of("ROLE_ANALYST", "ROLE_ADMIN"), 60_000);
        MockServerHttpRequest request = MockServerHttpRequest.get("/api/v1/fraud/transactions")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + token)
                .build();
        MockServerWebExchange exchange = MockServerWebExchange.from(request);

        AtomicReference<String> forwardedUser = new AtomicReference<>();
        AtomicReference<String> forwardedRoles = new AtomicReference<>();
        GatewayFilterChain chain = ex -> {
            forwardedUser.set(ex.getRequest().getHeaders().getFirst("X-User-Id"));
            forwardedRoles.set(ex.getRequest().getHeaders().getFirst("X-User-Roles"));
            return Mono.empty();
        };

        GatewayFilter gatewayFilter = filter.apply(new JwtAuthFilter.Config());
        gatewayFilter.filter(exchange, chain).block();

        assertEquals("analyst@finguard.com", forwardedUser.get());
        assertEquals("ROLE_ANALYST,ROLE_ADMIN", forwardedRoles.get());
    }

    @Test
    void rejectsTamperedOrExpiredTokensWithUnauthorized() {
        String expiredToken = issueToken("analyst@finguard.com", List.of("ROLE_ANALYST"), -10_000);
        assertThrows(JwtException.class, () -> filter.validateAndExtractClaims(expiredToken));

        MockServerHttpRequest badRequest = MockServerHttpRequest.get("/api/v1/fraud/transactions")
                .header(HttpHeaders.AUTHORIZATION, "Bearer invalid.jwt.signature")
                .build();
        MockServerWebExchange exchange = MockServerWebExchange.from(badRequest);

        GatewayFilterChain chain = ex -> {
            fail("Chain should not execute for invalid JWT");
            return Mono.empty();
        };

        filter.apply(new JwtAuthFilter.Config()).filter(exchange, chain).block();
        assertEquals(HttpStatus.UNAUTHORIZED, exchange.getResponse().getStatusCode());
    }
}
