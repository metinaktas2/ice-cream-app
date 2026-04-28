import { fireEvent, render, screen } from "@testing-library/react";
import ErrorMessage from "../ErrorMessage";

describe("ErrorMessage Component", () => {
  test("Prop olarak aldığı mesajı kullanır", () => {
    //component renderla
    render(<ErrorMessage message={"Ürünler yüklenemedi"} />);

    //ekranda ürünler yüklenemedi yazısı görünür
    screen.getByText("Ürünler yüklenemedi");
  });

  test("Prop olarak aldığı fonksiyonu kullanır", () => {
    //component renderla
    const { rerender } = render(<ErrorMessage message="Ürünler yüklenemedi" />);

    //tekrar dene butonu ekranda yoktur
    expect(screen.queryByRole("button")).not.toBeInTheDocument();

    //onRetry fonksiyonu ile birlikte componenti tekrar renderla
    const onRetry = jest.fn();
    rerender(<ErrorMessage message="Ürünler yüklenemedi" onRetry={onRetry} />);

    //tekrar dene butonu
    const retryBtn = screen.getByRole("button");

    //tekrar dene butonuna tıklanınca onRetry butonu çalışır
    fireEvent.click(retryBtn);

    //onRetry butonu çağırılı
    expect(onRetry).toHaveBeenCalled();
  });
});
