package br.senac.erplite.identity.repository;

import br.senac.erplite.identity.model.User;
import java.util.Map;
import java.util.Optional;
import org.springframework.stereotype.Repository;

@Repository
public class InMemoryUserRepository implements UserRepository {

	private final Map<String, User> users = Map.of(
		"usr_maria",
		new User("usr_maria", "Maria Souza", "maria@comercio.local")
	);

	public Optional<User> findById(String id) {
		return Optional.ofNullable(users.get(id));
	}
}
