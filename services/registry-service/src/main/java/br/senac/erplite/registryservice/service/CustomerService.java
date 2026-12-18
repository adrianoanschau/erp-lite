package br.senac.erplite.registryservice.service;

import java.util.List;

import org.springframework.stereotype.Service;

import br.senac.erplite.registryservice.model.Customer;
import br.senac.erplite.registryservice.repository.CustomerRepository;

@Service
public class CustomerService {
	private final CustomerRepository customerRepository;

	public CustomerService(CustomerRepository customerRepository) {
		this.customerRepository = customerRepository;
	}

	public List<Customer> findAll() {
		return customerRepository.findAll();
	}
}
