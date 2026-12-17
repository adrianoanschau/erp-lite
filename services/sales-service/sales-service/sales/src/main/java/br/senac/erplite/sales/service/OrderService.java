package br.senac.erplite.sales.service;

import br.senac.erplite.sales.model.Order;

// Biblioteca para converter JSON em objetos Java e vice-versa
import tools.jackson.databind.json.JsonMapper;

import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.List;

import java.util.Objects;
import java.util.Optional;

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

    //buscar um pedido específico pelo ID
    public Optional<Order> buscarPedidoPorId(String id) throws IOException {
      return listarPedidos()
              .stream()
              .filter(pedido -> Objects.equals(pedido.getId(), id))
              .findFirst();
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
