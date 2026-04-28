import { render, screen, waitFor } from "@testing-library/react";
import ProductList from "../ProductList";
import axios from "axios";
import { mockProducts } from "../../utils/constants";
import ProductCard from "../ProductCard";

//mock axios
jest.mock("axios");

//product card componenti mock et

//test içerisinde her component ekrana basılınca orijinal version yerine mock versiyonu kullanılır
jest.mock("../ProductCard", () => () => <div data-testid="product-card" />);

describe("ProductList Component", () => {
  test("başlangıçta loader görünür", () => {
    //api isteği atılınca  dönecek veri
    axios.get.mockReturnValue(() => new Promise(() => {}));

    render(<ProductList />);

    screen.getByTestId("loader");
  });

  test("hata durumunda error mesajı görünür", async () => {
    //api isteği atılınca  dönecek veri
    axios.get.mockRejectedValue(new Error("İnternet yavaş"));

    render(<ProductList />);

    //loader ekrandan kaybolana kadar bekle
    await waitFor(() => {
      expect(screen.queryByTestId("loader")).not.toBeInTheDocument();
    });

    //ekrana hata mesajı görünür mü
    screen.getByText("İnternet yavaş");
  });

  test("Veri yüklenince ürünler ekrana gelir", async () => {
    //api isteği atılınca  dönecek veri
    axios.get.mockResolvedValue({ data: mockProducts });

    //product list componentini render et
    render(<ProductList />);

    //loader ekrandan kaybolana kadar bekle
    await waitFor(() =>
      expect(screen.queryByTestId("loader")).not.toBeInTheDocument()
    );
    //ekrana mock'ladığğımız card component'ları gelir
    const products = screen.getAllByTestId("product-card");
    expect(products).toHaveLength(mockProducts.length);
  });
});
