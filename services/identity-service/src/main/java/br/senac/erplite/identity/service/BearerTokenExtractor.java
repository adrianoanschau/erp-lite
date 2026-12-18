package br.senac.erplite.identity.service;

import br.senac.erplite.identity.exception.ApiException;
import org.springframework.stereotype.Component;

@Component
public class BearerTokenExtractor {

	public String extract(String authorizationHeader) {
		if (authorizationHeader == null
			|| !authorizationHeader.startsWith("Bearer ")) {
			throw ApiException.unauthorized();
		}

		String token = authorizationHeader.substring("Bearer ".length()).trim();
		if (token.isEmpty()) {
			throw ApiException.unauthorized();
		}
		return token;
	}
}
