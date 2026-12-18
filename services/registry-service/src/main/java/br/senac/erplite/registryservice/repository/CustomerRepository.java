package br.senac.erplite.registryservice.repository;

import java.util.List;

import br.senac.erplite.registryservice.model.Customer;

public interface CustomerRepository {
	List<Customer> findAll();
}
