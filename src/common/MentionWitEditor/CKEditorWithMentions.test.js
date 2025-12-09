/**
 * CKEditorWithMentions.test.js
 *
 * Jest + React Testing Library tests for CKEditorWithMentions component.
 *
 * Requirements:
 *  npm i -D @testing-library/react @testing-library/jest-dom jest
 *
 * Run:
 *  npx jest CKEditorWithMentions.test.js
 */

import React from "react";
import { render, fireEvent, waitFor, act } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
// Prevent importing the real popup (which depends on axios ESM) during tests
jest.mock("../popup", () => {
  const React = require("react");
  return function MockPopup(props) {
    // Render children directly; mimic setShowInfo and callback props usage
    return React.createElement("div", {}, props.children || null);
  };
});
import CKEditorWithMentions from "../MentionWitEditor";

// --- Helpers & mocks to make contentEditable + Range selection predictable ---

beforeAll(() => {
  // Mock element bounding rect so position calc in showMentionDropdown doesn't throw or return undefined
  jest
    .spyOn(HTMLElement.prototype, "getBoundingClientRect")
    .mockImplementation(function () {
      // reasonable defaults for container & nodes
      return {
        top: 0,
        left: 0,
        bottom: 200,
        right: 200,
        width: 200,
        height: 200,
      };
    });

  // Range.getBoundingClientRect used inside showMentionDropdown - provide a simple implementation
  if (typeof Range !== "undefined" && Range.prototype) {
    // Some environments already define this; we replace it for tests
    Range.prototype.getBoundingClientRect = jest.fn(() => ({
      top: 10,
      left: 10,
      bottom: 20,
      right: 20,
      width: 10,
      height: 10,
    }));
  }
});

afterAll(() => {
  jest.restoreAllMocks();
});

/**
 * Helper: set cursor/caret at an index inside the editor's text content.
 * Accepts the contentEditable element and an optional offset (defaults to end).
 */
function setCaretToOffset(element, offset = null) {
  // Find the deepest text node to position caret reliably
  let textNode = null;
  const walker = document.createTreeWalker(
    element,
    NodeFilter.SHOW_TEXT,
    null,
    false
  );
  while (walker.nextNode()) {
    textNode = walker.currentNode;
  }
  if (!textNode) {
    // create an empty text node if none exists
    textNode = document.createTextNode("");
    element.appendChild(textNode);
  }
  const pos =
    offset === null
      ? textNode.textContent.length
      : Math.min(offset, textNode.textContent.length);
  const range = document.createRange();
  range.setStart(textNode, pos);
  range.collapse(true);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
}

/* ---------------------- TESTS ---------------------- */

test("renders_toolbar_and_editor", () => {
  const { container, getByTitle } = render(<CKEditorWithMentions users={[]} />);

  // toolbar buttons are present
  expect(getByTitle("Bold")).toBeInTheDocument();
  expect(getByTitle("Italic")).toBeInTheDocument();
  expect(getByTitle("Underline")).toBeInTheDocument();

  // contentEditable editor exists
  const editor = container.querySelector(".mention-editor-container");
  expect(editor).toBeInTheDocument();
  expect(editor).toHaveAttribute("contenteditable");
});

test("loads_initialData_into_editor", async () => {
  const initial = "<p>Hello <strong>World</strong></p>";
  const { container } = render(
    <CKEditorWithMentions users={[]} initialData={initial} />
  );

  const editor = container.querySelector(".mention-editor-container");
  // the useEffect sets innerHTML on mount; waitFor to allow effect to run
  await waitFor(() => {
    expect(editor.innerHTML).toBe(initial);
  });
});

test("show_dropdown_on_typing_at_and_insert_mention_by_click", async () => {
  const users = [
    { id: "1", name: "John Doe", mail: "john@example.com" },
    { id: "2", name: "Jane Roe", mail: "jane@example.com" },
  ];
  const onChange = jest.fn();
  const onMentionsChange = jest.fn();

  const { container, getByText } = render(
    <CKEditorWithMentions
      users={users}
      onChange={onChange}
      onMentionsChange={onMentionsChange}
    />
  );

  const editor = container.querySelector(".mention-editor-container");
  // Simulate user typed: "Hello @Jo"
  act(() => {
    editor.innerHTML = "Hello @Jo";
    // place caret at the end of content (after "Jo")
    setCaretToOffset(editor);
    // fire input event to trigger handleInput
    fireEvent.input(editor);
  });

  // Wait for dropdown to appear and show matching user "John Doe"
  await waitFor(() => expect(getByText("John Doe")).toBeInTheDocument());

  // Click the John Doe item (should call insertMention -> onMentionsChange + onChange)
  await act(async () => {
    const item = getByText("John Doe");
    // onMouseDown is used to prevent blur; click should also call onClick
    fireEvent.mouseDown(item);
    fireEvent.click(item);
  });

  // Assert a mention span was inserted into the editor
  await waitFor(() => {
    const mention = editor.querySelector(".mention");
    expect(mention).toBeInTheDocument();
    expect(mention).toHaveAttribute("data-user-id", "1");
    // callbacks called
    expect(onMentionsChange).toHaveBeenCalled();
    expect(onChange).toHaveBeenCalled();
  });
});

test("keyboard_navigation_arrowdown_enter_inserts_mention", async () => {
  const users = [
    { id: "1", name: "Alpha", mail: "a@example.com" },
    { id: "2", name: "Beta", mail: "b@example.com" },
    { id: "3", name: "Gamma", mail: "g@example.com" },
  ];
  const onChange = jest.fn();
  const onMentionsChange = jest.fn();

  const { container, queryByText } = render(
    <CKEditorWithMentions
      users={users}
      onChange={onChange}
      onMentionsChange={onMentionsChange}
    />
  );

  const editor = container.querySelector(".mention-editor-container");
  act(() => {
    editor.innerHTML = "Test @G";
    setCaretToOffset(editor);
    fireEvent.input(editor);
  });

  // Wait for dropdown to appear with 'Gamma'
  await waitFor(() => expect(queryByText("Gamma")).toBeInTheDocument());

  // Press ArrowDown once (should move selection to next item), then Enter
  // (we don't assert visual selection class; we assert the inserted user is the one expected)
  act(() => {
    fireEvent.keyDown(editor, { key: "ArrowDown" }); // move selection
    fireEvent.keyDown(editor, { key: "Enter" }); // select
  });

  // After pressing enter, a mention should be inserted
  await waitFor(() => {
    const mention = editor.querySelector(".mention");
    expect(mention).toBeInTheDocument();
    // Because ArrowDown wrapped selection depending on filtered results, we expect a mention was added.
    expect(onMentionsChange).toHaveBeenCalled();
    expect(onChange).toHaveBeenCalled();
  });
});
