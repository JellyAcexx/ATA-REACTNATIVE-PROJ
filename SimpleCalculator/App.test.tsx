import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import App from "./App";

describe("Simple Calculator Integration Test", () => {
  test("adds two positive numbers", () => {
    const { getByTestId, toJSON } = render(<App />);

    fireEvent.changeText(getByTestId("input1"), "10");
    fireEvent.changeText(getByTestId("input2"), "15");
    fireEvent.press(getByTestId("addButton"));

    expect(getByTestId("resultText")).toHaveTextContent("Result: 25");
    expect(toJSON()).toMatchSnapshot();
  });

  test("adds zero correctly", () => {
    const { getByTestId, toJSON } = render(<App />);

    fireEvent.changeText(getByTestId("input1"), "0");
    fireEvent.changeText(getByTestId("input2"), "5");
    fireEvent.press(getByTestId("addButton"));

    expect(getByTestId("resultText")).toHaveTextContent("Result: 5");
    //SNAPSHOT TEST
    expect(toJSON()).toMatchSnapshot();
  });

  test("adds negative numbers", () => {
    const { getByTestId, toJSON} = render(<App />);

    fireEvent.changeText(getByTestId("input1"), "-5");
    fireEvent.changeText(getByTestId("input2"), "2");
    fireEvent.press(getByTestId("addButton"));

    expect(getByTestId("resultText")).toHaveTextContent("Result: -3");
    expect(toJSON()).toMatchSnapshot();
  });

  test("adds decimal numbers", () => {
    const { getByTestId, toJSON } = render(<App />);

    fireEvent.changeText(getByTestId("input1"), "2.5");
    fireEvent.changeText(getByTestId("input2"), "3.5");
    fireEvent.press(getByTestId("addButton"));

    expect(getByTestId("resultText")).toHaveTextContent("Result: 6");
    expect(toJSON()).toMatchSnapshot();
  });

  test("clears all fields and resets the result", () => {
    const { getByTestId, toJSON } = render(<App />);
    fireEvent.changeText(getByTestId("input1"), "20");
    fireEvent.changeText(getByTestId("input2"), "30");
    fireEvent.press(getByTestId("addButton"));

    expect(getByTestId("resultText")).toHaveTextContent("Result: 50");
    fireEvent.press(getByTestId("clearButton"));

    expect(getByTestId("input1").props.value).toBe("");
    expect(getByTestId("input2").props.value).toBe("");
    expect(getByTestId("resultText")).toHaveTextContent("Result:");
    expect(getByTestId("resultText")).not.toHaveTextContent("50");
     expect(toJSON()).toMatchSnapshot();
  });
});
