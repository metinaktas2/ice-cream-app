import { fireEvent, render, screen } from "@testing-library/react";
import Header from "../Header";

describe("Header Component", () => {
  test("Mobile menu toggle functionality", () => {
    render(<Header />);

    //menü ikonnunu al
    const menuButton = screen.getByLabelText("Toggle menu");

    //menü linki var mı kontrolü
    expect(screen.queryByText("Anasayfa")).toBeInTheDocument();

    //menü ikonuna tıkla
    fireEvent.click(menuButton);

    //anasayfa linki 2 tane mi kontrolü
    const homeLinks = screen.getAllByText("Anasayfa");
    expect(homeLinks).toHaveLength(2);

    //menu butonuna tıkla
    fireEvent.click(menuButton);

    //anasayfa linki 1 tane mi kontrolü
    const homeLinksAgain = screen.getAllByText("Anasayfa");
    expect(homeLinksAgain).toHaveLength(1);
  });

  test("Keyboard navigation", () => {
    render(<Header />);

    //menu butonunu al
    const menuButton = screen.getByLabelText("Toggle menu");

    //enter tuşuna bas
    fireEvent.keyDown(menuButton, { key: "Enter" });

    //anasayfa linki 2 tane mi kontrolü
    const homeLinks = screen.getAllByText("Anasayfa");
    expect(homeLinks).toHaveLength(2);

    //space tuşuna bas
    fireEvent.keyDown(menuButton, { key: " " });

    //anasayfa linki 1 tane mi kontrolü
    const homeLinksAgain = screen.getAllByText("Anasayfa");
    expect(homeLinksAgain).toHaveLength(1);
  });
});
