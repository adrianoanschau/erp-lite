package br.senac.erplite.identity.repository;

import br.senac.erplite.identity.model.User;
import java.util.Optional;

public interface UserRepository {

	Optional<User> findById(String id);

	Optional<User> findByEmail(String email);
}
