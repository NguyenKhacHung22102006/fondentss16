import React, { Component,ChangeEvent,FormEvent } from "react";

interface IState {
  name: string;
  email: string;
  age: string;
  error: string;
  submitted: boolean;
}

class UserForm extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: "",
      email: "",
      age: "",
      error: "",
      submitted: false,
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({
      [e.target.name]: e.target.value,
      error: "",
    } as unknown as Pick<IState, keyof IState>);
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { name, email, age } = this.state;

    if (!email.includes("@")) {
      this.setState({ error: "Email không hợp lệ", submitted: false });
      return;
    }

    if (Number(age) < 0) {
      this.setState({ error: "Tuổi không được âm", submitted: false });
      return;
    }

    this.setState({ error: "", submitted: true });
  };

  handleReset = () => {
    this.setState({
      name: "",
      email: "",
      age: "",
      error: "",
      submitted: false,
    });
  };

  render() {
    const { name, email, age, error, submitted } = this.state;

    return (
      <div style={{  marginTop: "30px" }}>
        <h2>User Form</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <input
              type="text"
              name="name"
              placeholder="Nhập tên"
              value={name}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Nhập email"
              value={email}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <input
              type="number"
              name="age"
              placeholder="Nhập tuổi"
              value={age}
              onChange={this.handleChange}
            />
          </div>
          <button type="submit">Gửi</button>
          <button type="button" onClick={this.handleReset}>
            Xóa tất cả
          </button>
        </form>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {submitted && !error && (
          <div style={{ marginTop: "20px" }}>
            <h3>Thông tin đã nhập:</h3>
            <p>Họ tên: {name}</p>
            <p>Email: {email}</p>
            <p>Tuổi: {age}</p>
          </div>
        )}
      </div>
    );
  }
}

export default UserForm;
