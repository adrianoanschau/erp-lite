package br.senac.erplite.registry_service.service;

import br.senac.erplite.registry_service.model.Customer;
import br.senac.erplite.registry_service.repository.CustomerRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service /*é um serviço */
public class CustomerService {

    private final CustomerRepository customerRepository;

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    public List<Customer> findAll() {
        return customerRepository.findAll();
    }
}