package br.senac.erplite.registryservice.repository;

import java.util.List;

import br.senac.erplite.registryservice.model.Product;

public interface ProductRepository {
	List<Product> findAll();
}
