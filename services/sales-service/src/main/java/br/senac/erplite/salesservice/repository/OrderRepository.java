package br.senac.erplite.salesservice.repository;

import java.util.List;
import java.util.Optional;

import br.senac.erplite.salesservice.model.Order;

public interface OrderRepository {
	List<Order> findAll();

	Optional<Order> findById(String id);
}
