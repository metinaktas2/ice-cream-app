const { render, screen } = require("@testing-library/react");
const { default: Loader } = require("../Loader");

test("Prop olarak aldığı mesajı kullanır", () => {
  //componentı renderla
  const { rerender } = render(<Loader />);

  //ekranda yükleniyor... yazar
  screen.getByText("Yükleniyor...");

  //message göndererek componentı tekrar renderla
  rerender(<Loader message="İndiriliyor..." />);

  //ekranda indiriliyor... yazısı görünür
  screen.getByText("İndiriliyor...");
});
