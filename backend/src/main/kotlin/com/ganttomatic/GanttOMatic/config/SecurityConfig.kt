package com.ganttomatic.GanttOMatic.config

import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity
import org.springframework.security.config.annotation.web.builders.HttpSecurity
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity
import org.springframework.security.config.http.SessionCreationPolicy
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter
import org.springframework.security.web.SecurityFilterChain
import org.springframework.web.cors.CorsConfiguration
import org.springframework.web.cors.CorsConfigurationSource
import org.springframework.web.cors.UrlBasedCorsConfigurationSource

@Configuration
@EnableWebSecurity
@EnableMethodSecurity(prePostEnabled = true)
class SecurityConfig {

    @Bean
    fun filterChain(http: HttpSecurity): SecurityFilterChain {
        http
            .anonymous { it.disable() }
//            .csrf { it.disable() }
//            .cors { it.configurationSource(corsConfigurationSource()) }
//            .sessionManagement { session ->
//                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
//            }
//            .authorizeHttpRequests { authz ->
//                authz
//                    .requestMatchers("/actuator/health").permitAll()
//                    .requestMatchers("/api/public/**").permitAll()
//                    .requestMatchers("/graphql").authenticated()
//                    .requestMatchers("/api/**").authenticated()
//                    .anyRequest().authenticated()
//            }
//            .oauth2ResourceServer { oauth2 ->
//                oauth2.jwt { jwt ->
//                    jwt.jwtAuthenticationConverter(jwtAuthenticationConverter())
//                }
//            }

        return http.build()
    }

    @Bean
    fun corsConfigurationSource(): CorsConfigurationSource {
        val configuration = CorsConfiguration()
        // For development - restrict this in production
        configuration.allowedOriginPatterns = listOf("http://localhost:3000", "http://localhost:3001")
        configuration.allowedMethods = listOf("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH")
        configuration.allowedHeaders = listOf("*")
        configuration.allowCredentials = false // Changed to false for JWT tokens
        configuration.exposedHeaders = listOf("Authorization")

        val source = UrlBasedCorsConfigurationSource()
        source.registerCorsConfiguration("/**", configuration)
        return source
    }

    @Bean
    fun jwtAuthenticationConverter(): JwtAuthenticationConverter {
        val grantedAuthoritiesConverter = JwtGrantedAuthoritiesConverter()

        // Configure how to extract authorities from JWT
        grantedAuthoritiesConverter.setAuthoritiesClaimName("scp") // or "scope"
        grantedAuthoritiesConverter.setAuthorityPrefix("SCOPE_")

        val jwtConverter = JwtAuthenticationConverter()
        jwtConverter.setJwtGrantedAuthoritiesConverter { jwt ->
            val scopeAuthorities = grantedAuthoritiesConverter.convert(jwt) ?: emptyList()

            // Add custom authorities from roles and groups
            val roleAuthorities = (jwt.getClaimAsStringList("roles") ?: emptyList())
                .map { org.springframework.security.core.authority.SimpleGrantedAuthority("ROLE_$it") }

            val groupAuthorities = (jwt.getClaimAsStringList("groups") ?: emptyList())
                .map { org.springframework.security.core.authority.SimpleGrantedAuthority("GROUP_$it") }

            val permissionAuthorities = (jwt.getClaimAsStringList("permissions") ?: emptyList())
                .map { org.springframework.security.core.authority.SimpleGrantedAuthority("PERMISSION_$it") }

            scopeAuthorities + roleAuthorities + groupAuthorities + permissionAuthorities
        }

        return jwtConverter
    }
}
