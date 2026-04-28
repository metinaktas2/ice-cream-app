import { fireEvent, render, screen } from "@testing-library/react";
import ProductCard from "../ProductCard";
import { mockProducts } from "../../utils/constants";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/cartSlice";

//mock dispatch
jest.mock("react-redux", () => ({
  useDispatch: jest.fn(),
}));

describe("Product card component", () => {
  //useDispatch mock fonk. çağırılınca geriye mock dispatch metodunu döndürecek
  const dispatchMock = jest.fn();
  beforeEach(() => {
    useDispatch.mockReturnValue(dispatchMock);
  });

  test("Prop olarak alınan bilgiler ekranda gösterilir mi?", () => {
    render(<ProductCard product={mockProducts[0]} />);

    //resim ekrana gelir
    const image = screen.getByAltText(mockProducts[0].name);
    expect(image).toHaveAttribute("src", mockProducts[0].image);

    //ürünün adı ekrana gelir
    screen.getByRole("heading", { name: mockProducts[0].name });

    //fiyat ekrana gelir
    screen.getByText(`₺${mockProducts[0].price} / top`);
  });

  test("Seçeneklerden biri seçilince buton aktif olur", () => {
    render(<ProductCard product={mockProducts[0]} />);

    //buton elementlerini seç
    const cornetBtn = screen.getByRole("button", { name: "Külah" });
    const cupBtn = screen.getByRole("button", { name: "Bardakta" });

    //iki buton da seçili değildir
    expect(cornetBtn).toHaveClass("bg-gray-300");
    expect(cupBtn).toHaveClass("bg-gray-300");

    //Külahta butonuna tıkla
    fireEvent.click(cornetBtn);

    //külahta butonu aktif olur ve bardakta butonu aktif değildir
    expect(cornetBtn).toHaveClass("bg-red-600");
    expect(cupBtn).not.toHaveClass("bg-red-600");

    //Bardakta butonuna tıkla
    fireEvent.click(cupBtn);

    //bardakta butonu aktif diğeri inaktiftir
    expect(cupBtn).toHaveClass("bg-red-600");
    expect(cornetBtn).not.toHaveClass("bg-red-600");
  });

  test("Sepete ekle butonu düzgün çalışır", () => {
    render(<ProductCard product={mockProducts[0]} />);

    //ekranda sepete ekle butonu yoktur
    expect(
      screen.queryByRole("button", { name: "SEPETE EKLE" })
    ).not.toBeInTheDocument();

    //Külahta butonuna tıkla
    fireEvent.click(screen.getByRole("button", { name: "Külah" }));

    //ekrana buton sepete ekle butonu gelir
    expect(
      screen.getByRole("button", { name: "SEPETE EKLE" })
    ).toBeInTheDocument();

    //sepete ekle butonuna tıkla
    fireEvent.click(screen.getByRole("button", { name: "SEPETE EKLE" }));

    //dispatch fonk. doğru parametrelerle çalışır
    expect(dispatchMock).toHaveBeenCalledWith(
      addToCart({
        productId: mockProducts[0].id,
        name: mockProducts[0].name,
        price: mockProducts[0].price,
        image: mockProducts[0].image,
        format: "Külah",
      })
    );

    //sepete ekle butonu gizlenir
    expect(
      screen.queryByRole("button", { name: "SEPETE EKLE" })
    ).not.toBeInTheDocument();
  });
});
