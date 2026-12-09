package br.senac.erplite.identity.controller;

import br.senac.erplite.identity.dto.LoginRequest;
import br.senac.erplite.identity.dto.LoginResponse;
import br.senac.erplite.identity.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

	private final AuthService authService;

	public AuthController(AuthService authService) {
		this.authService = authService;
	}

	@PostMapping("/login")
	@Operation(summary = "Autentica um usuário")
	@ApiResponse(responseCode = "200", description = "Credencial aceita")
	@ApiResponse(responseCode = "400", description = "Dados de login inválidos")
	@ApiResponse(responseCode = "401", description = "E-mail ou senha inválidos")
	public LoginResponse login(@Valid @RequestBody LoginRequest request) {
		return authService.login(request);
	}
}
