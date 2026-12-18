package br.senac.erplite.identity.service;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Base64;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class JwtTokenService {

	private static final Pattern SUBJECT_PATTERN =
		Pattern.compile("\"sub\":\"([^\"]+)\"");
	private static final Pattern EXPIRATION_PATTERN =
		Pattern.compile("\"exp\":(\\d+)");

	private final byte[] secret;
	private final long expirationSeconds;

	public JwtTokenService(
		@Value("${jwt.secret}") String secret,
		@Value("${jwt.expiration-seconds}") long expirationSeconds
	) {
		if (secret.getBytes(StandardCharsets.UTF_8).length < 32) {
			throw new IllegalArgumentException("JWT_SECRET must contain at least 32 bytes.");
		}
		this.secret = secret.getBytes(StandardCharsets.UTF_8);
		this.expirationSeconds = expirationSeconds;
	}

	public String createToken(String subject) {
		String header = "{\"alg\":\"HS256\",\"typ\":\"JWT\"}";
		long expiration = Instant.now().getEpochSecond() + expirationSeconds;
		String payload = "{\"sub\":\"" + subject + "\",\"exp\":" + expiration + "}";

		String encodedHeader = encode(header);
		String encodedPayload = encode(payload);
		String unsignedToken = encodedHeader + "." + encodedPayload;
		String signature = encode(hmacSha256(unsignedToken));

		return unsignedToken + "." + signature;
	}

	public String validateToken(String token) {
		String[] parts = token.split("\\.");
		if (parts.length != 3) {
			throw new IllegalArgumentException("Invalid JWT.");
		}

		String unsignedToken = parts[0] + "." + parts[1];
		String expectedSignature = encode(hmacSha256(unsignedToken));
		if (!constantTimeEquals(parts[2], expectedSignature)) {
			throw new IllegalArgumentException("Invalid JWT signature.");
		}

		String header = decode(parts[0]);
		if (!header.contains("\"alg\":\"HS256\"")) {
			throw new IllegalArgumentException("Invalid JWT algorithm.");
		}

		String payload = decode(parts[1]);
		Matcher expirationMatcher = EXPIRATION_PATTERN.matcher(payload);
		if (!expirationMatcher.find()
			|| Long.parseLong(expirationMatcher.group(1)) <= Instant.now().getEpochSecond()) {
			throw new IllegalArgumentException("Expired JWT.");
		}

		Matcher subjectMatcher = SUBJECT_PATTERN.matcher(payload);
		if (!subjectMatcher.find()) {
			throw new IllegalArgumentException("JWT subject is missing.");
		}
		return subjectMatcher.group(1);
	}

	private byte[] hmacSha256(String unsignedToken) {
		try {
			Mac mac = Mac.getInstance("HmacSHA256");
			mac.init(new SecretKeySpec(secret, "HmacSHA256"));
			return mac.doFinal(unsignedToken.getBytes(StandardCharsets.US_ASCII));
		} catch (Exception exception) {
			throw new IllegalStateException("Could not sign JWT.", exception);
		}
	}

	private static String encode(String value) {
		return encode(value.getBytes(StandardCharsets.UTF_8));
	}

	private static String encode(byte[] value) {
		return Base64.getUrlEncoder().withoutPadding().encodeToString(value);
	}

	private static String decode(String value) {
		return new String(
			Base64.getUrlDecoder().decode(value),
			StandardCharsets.UTF_8
		);
	}

	private static boolean constantTimeEquals(String first, String second) {
		if (first.length() != second.length()) {
			return false;
		}
		int difference = 0;
		for (int index = 0; index < first.length(); index++) {
			difference |= first.charAt(index) ^ second.charAt(index);
		}
		return difference == 0;
	}
}
