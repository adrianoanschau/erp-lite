package br.senac.erplite.registryservice.repository;

import java.util.List;

import br.senac.erplite.registryservice.model.Supplier;

public interface SupplierRepository {
	List<Supplier> findAll();
}
