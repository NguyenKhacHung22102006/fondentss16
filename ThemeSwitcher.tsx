import React, { Component } from "react";
import "./ThemeSwitcher.css"; 

interface IState {
  isDarkMode: boolean;
}

class ThemeSwitcher extends Component<{}, IState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isDarkMode: false,
    };
  }

  toggleTheme = () => {
    this.setState((prevState) => ({
      isDarkMode: !prevState.isDarkMode,
    }));
  };

  render() {
    const { isDarkMode } = this.state;

    return (
      <div className={isDarkMode ? "dark" : "light"}>
        <h2>
          {isDarkMode ? "Chế độ Tối đang bật" : "Chế độ Sáng đang bật"}
        </h2>
        <button onClick={this.toggleTheme}>Chuyển theme</button>
      </div>
    );
  }
}

export default ThemeSwitcher;
