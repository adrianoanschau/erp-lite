
package br.senac.erplite.sales.service;

import br.senac.erplite.sales.model.Order;

// Biblioteca para converter JSON em objetos Java e vice-versa
import tools.jackson.databind.json.JsonMapper;

import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.List;

@Service
public class OrderService {

    // Converte JSON em objeto Java
    private final JsonMapper objectMapper = new JsonMapper();

    // Busca todos os pedidos do arquivo JSON
    public List<Order> listarPedidos() throws IOException {

        // Localiza o arquivo orders.json
        ClassPathResource resource = new ClassPathResource("orders.json");

        // Abre o arquivo e fecha automaticamente após a leitura
        try (var input = resource.getInputStream()) {

            OrdersResponse resposta = objectMapper.readValue(
                input,
                OrdersResponse.class
            );

            return resposta.getItems();
        }
    }

    // Representa a estrutura que envolve a lista de pedidos no JSON
    public static class OrdersResponse {

        private List<Order> items;

        public List<Order> getItems() {
            return items;
        }

        public void setItems(List<Order> items) {
            this.items = items;
        }
    }
}
