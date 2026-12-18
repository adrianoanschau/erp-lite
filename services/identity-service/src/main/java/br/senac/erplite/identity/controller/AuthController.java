package br.senac.erplite.identity.controller;

import br.senac.erplite.identity.dto.CurrentUserResponse;
import br.senac.erplite.identity.dto.InvitationRequest;
import br.senac.erplite.identity.dto.InvitationResponse;
import br.senac.erplite.identity.dto.InvitationStatusResponse;
import br.senac.erplite.identity.dto.LoginRequest;
import br.senac.erplite.identity.dto.LoginResponse;
import br.senac.erplite.identity.dto.SetPasswordRequest;
import br.senac.erplite.identity.model.InitialAdminConfiguration;
import br.senac.erplite.identity.service.AuthService;
import br.senac.erplite.identity.service.BearerTokenExtractor;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

	private final AuthService authService;
	private final BearerTokenExtractor bearerTokenExtractor;
	private final String initialAdminName;
	private final String initialAdminEmail;
	private final String initialAdminSetupKey;

	public AuthController(
		AuthService authService,
		BearerTokenExtractor bearerTokenExtractor,
		@Value("${identity.initial-admin.name:}") String initialAdminName,
		@Value("${identity.initial-admin.email:}") String initialAdminEmail,
		@Value("${identity.initial-admin.setup-key:}") String initialAdminSetupKey
	) {
		this.authService = authService;
		this.bearerTokenExtractor = bearerTokenExtractor;
		this.initialAdminName = initialAdminName;
		this.initialAdminEmail = initialAdminEmail;
		this.initialAdminSetupKey = initialAdminSetupKey;
	}

	@PostMapping("/login")
	@Operation(summary = "Autentica um usuário")
	@ApiResponse(responseCode = "200", description = "Credencial aceita")
	@ApiResponse(responseCode = "400", description = "Dados de login inválidos")
	@ApiResponse(responseCode = "401", description = "E-mail ou senha inválidos")
	public LoginResponse login(@Valid @RequestBody LoginRequest request) {
		return authService.login(request);
	}

	@GetMapping("/me")
	@Operation(summary = "Consulta o usuário atual")
	@SecurityRequirement(name = "bearerAuth")
	@ApiResponse(responseCode = "200", description = "Usuário atual")
	@ApiResponse(responseCode = "401", description = "Sessão inválida ou ausente")
	public CurrentUserResponse currentUser(
		@RequestHeader(value = "Authorization", required = false) String authorization
	) {
		String accessToken = bearerTokenExtractor.extract(authorization);
		return authService.currentUser(accessToken);
	}

	@PostMapping("/logout")
	@Operation(summary = "Encerra a sessão")
	@SecurityRequirement(name = "bearerAuth")
	@ApiResponse(responseCode = "204", description = "Sessão encerrada")
	@ApiResponse(responseCode = "401", description = "Sessão inválida ou ausente")
	public ResponseEntity<Void> logout(
		@RequestHeader(value = "Authorization", required = false) String authorization
	) {
		String accessToken = bearerTokenExtractor.extract(authorization);
		authService.logout(accessToken);
		return ResponseEntity.noContent().build();
	}

	@PostMapping("/setup")
	@Operation(
		summary = "Cria o primeiro administrador",
		description = "Usa INITIAL_ADMIN_NAME e INITIAL_ADMIN_EMAIL. Só funciona quando não há usuários."
	)
	@SecurityRequirement(name = "setupKeyAuth")
	@ApiResponse(responseCode = "201", description = "Administrador inicial criado com link de primeiro acesso")
	@ApiResponse(responseCode = "400", description = "Configuração inválida")
	@ApiResponse(responseCode = "401", description = "Chave de setup ausente ou inválida")
	@ApiResponse(responseCode = "409", description = "O setup inicial já foi concluído")
	@ApiResponse(responseCode = "500", description = "Chave de setup não configurada ou fraca")
	public ResponseEntity<InvitationResponse> setupZero(
		@RequestHeader(value = "X-Setup-Key", required = false) String setupKey
	) {
		InitialAdminConfiguration configuration = new InitialAdminConfiguration(
			initialAdminName,
			initialAdminEmail
		);
		return ResponseEntity.status(HttpStatus.CREATED)
			.body(authService.setupZero(configuration, setupKey, initialAdminSetupKey));
	}

	@PostMapping("/invitations")
	@Operation(summary = "Convida um usuário para o primeiro acesso")
	@SecurityRequirement(name = "bearerAuth")
	@ApiResponse(responseCode = "201", description = "Convite criado com link de primeiro acesso")
	@ApiResponse(responseCode = "400", description = "Nome ou e-mail inválido ou já cadastrado")
	@ApiResponse(responseCode = "401", description = "Sessão inválida ou ausente")
	public ResponseEntity<InvitationResponse> inviteUser(
		@Valid @RequestBody InvitationRequest request,
		@RequestHeader(value = "Authorization", required = false) String authorization
	) {
		String accessToken = bearerTokenExtractor.extract(authorization);
		return ResponseEntity.status(201)
			.body(authService.inviteUser(request, accessToken));
	}

	@GetMapping("/invitations/{token}")
	@Operation(summary = "Valida um convite de primeiro acesso")
	@ApiResponse(responseCode = "200", description = "Convite válido")
	@ApiResponse(responseCode = "404", description = "Token inválido, expirado ou já utilizado")
	public InvitationStatusResponse invitationStatus(@PathVariable String token) {
		return authService.invitationStatus(token);
	}

	@PostMapping("/invitations/{token}")
	@Operation(summary = "Define a senha no primeiro acesso")
	@ApiResponse(responseCode = "204", description = "Senha definida e convite consumido")
	@ApiResponse(responseCode = "400", description = "Senha inválida")
	@ApiResponse(responseCode = "404", description = "Token inválido, expirado ou já utilizado")
	public ResponseEntity<Void> setPassword(
		@PathVariable String token,
		@Valid @RequestBody SetPasswordRequest request
	) {
		authService.setPassword(token, request);
		return ResponseEntity.noContent().build();
	}
}
