function Footer() {
    const date=new Date().getFullYear();
  return (
    <div>
      <footer>
        <p className="classname-footer">&copy;{date}: NoteApp</p>
        <p className="note">Note: This is a dummy project so notes added by one will seen by other as no login and signup system</p>
      </footer>
    </div>
  )
}

export default Footer
