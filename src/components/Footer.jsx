const Footer = ({ remaining }) => {
    let message;
    if (remaining === 0) {
        message = "Aucune tâche restante";
    } else if (remaining === 1) {
        message = "1 tâche restante";
    } else {
        message = `${remaining} tâches restantes`;
    }

  return (
    <footer className="footer">
      {message}
    </footer>
  );

}

export default Footer;
