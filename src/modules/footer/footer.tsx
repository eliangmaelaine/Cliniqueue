export default function Footer() {

  const date = new Date();
  const currentYear = date.getFullYear();

  return (
    <footer className="text-center mx-4 my-4">&copy; All Rights Reserved. {currentYear}</footer>
  )
}