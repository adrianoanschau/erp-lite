package br.senac.erplite.registryservice.service;

import java.util.List;

import org.springframework.stereotype.Service;

import br.senac.erplite.registryservice.model.Supplier;
import br.senac.erplite.registryservice.repository.SupplierRepository;

@Service
public class SupplierService {
	private final SupplierRepository supplierRepository;

	public SupplierService(SupplierRepository supplierRepository) {
		this.supplierRepository = supplierRepository;
	}

	public List<Supplier> findAll() {
		return supplierRepository.findAll();
	}
}
