package br.senac.erplite.registry_service.service;

import br.senac.erplite.registry_service.model.Supplier;
import br.senac.erplite.registry_service.repository.SupplierRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service /*é um serviço */
public class SupplierService {

    private final SupplierRepository supplierRepository;

    public SupplierService(SupplierRepository supplierRepository) {
        this.supplierRepository = supplierRepository;
    }

    public List<Supplier> findAll() {
        return supplierRepository.findAll();
    }
}