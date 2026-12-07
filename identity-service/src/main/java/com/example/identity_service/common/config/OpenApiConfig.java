package com.example.identity_service.common.config;

import org.springdoc.core.utils.SpringDocUtils;
import org.springframework.context.annotation.Configuration;

import com.example.identity_service.security.annotation.CurrentUser;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import io.swagger.v3.oas.annotations.servers.Server;
import jakarta.annotation.PostConstruct;

@Configuration
@OpenAPIDefinition(
        info = @Info(title = "BDS360 - Identity Service API", version = "1.0", description = "API xác thực, quản lý người dùng và xác minh tài khoản", contact = @Contact(name = "Dev Team", email = "dev@bds360.vn")),
        servers = @Server(url = "http://localhost:8080", description = "API Gateway"),
        security = @SecurityRequirement(name = "bearerAuth"))
@SecurityScheme(name = "bearerAuth", type = SecuritySchemeType.HTTP, scheme = "bearer", bearerFormat = "JWT", description = "Nhập mã JWT Token của bạn vào đây (Không cần gõ chữ 'Bearer ')")
public class OpenApiConfig {

    @PostConstruct
    public void init() {

        SpringDocUtils.getConfig().addAnnotationsToIgnore(CurrentUser.class);
    }
}