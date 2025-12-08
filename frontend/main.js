class App {
  constructor(root) {
    this.root = root;
    this.render();
  }

  render() {
    this.root.innerHTML = `
      <h1>Student Study Management</h1>
     
    `;
  }
}

const appRoot = document.getElementById("app");
new App(appRoot);
