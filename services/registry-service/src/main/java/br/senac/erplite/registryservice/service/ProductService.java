package br.senac.erplite.registryservice.service;

import java.util.List;

import org.springframework.stereotype.Service;

import br.senac.erplite.registryservice.model.Product;
import br.senac.erplite.registryservice.repository.ProductRepository;

@Service
public class ProductService {
	private final ProductRepository productRepository;

	public ProductService(ProductRepository productRepository) {
		this.productRepository = productRepository;
	}

	public List<Product> findAll() {
		return productRepository.findAll();
	}
}
