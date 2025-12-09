import { useState, useRef, useCallback, useEffect } from "react";
import CommonPopup from "../popup";
import PropTypes from "prop-types";
import { ToastMessages } from "../ToastMessages/index";
import TextInput from "../FormsFields/TextInput/TextInput";
import { pattern } from "../../utils/common";

// Simple toolbar button used inside this editor
const ToolbarButton = ({ onClick = () => {}, title, children }) => {
  return (
    <button
      type="button"
      onMouseDown={(e) => {
        e.preventDefault();
        onClick();
      }}
      title={title}
      style={{
        padding: "6px 8px",
        background: "white",
        border: "1px solid transparent",
        borderRadius: "4px",
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
};

const CKEditorWithMentions = ({
  users,
  initialData = "",
  onChange = () => {},
  editorStyle = {},
  onMentionsChange = () => {},
  disable = false,
  required = false,
  label = "",
}) => {
  const [showMentions, setShowMentions] = useState(false);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [mentionPosition, setMentionPosition] = useState({ top: 0, left: 0 });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [atPosition, setAtPosition] = useState(null);
  const [selectedMentions, setSelectedMentions] = useState([]);
  const [selectionInfo, setSelectionInfo] = useState({
    hasLinks: false,
    isAllLinked: false,
    hasSelection: false,
  });
  const [showLinkPopup, setShowLinkPopup] = useState(false);
  const [linkValue, setLinkValue] = useState("");
  const editorRef = useRef(null);
  const containerRef = useRef(null);
  const savedRangeRef = useRef(null);
  const linkSubmittedRef = useRef(false);

  useEffect(() => {
    if (editorRef.current && initialData && initialData.trim() !== "") {
      editorRef.current.innerHTML = initialData;
    }
  }, [initialData]);

  useEffect(() => {
    const updateSelectionInfo = () => {
      const selection = window.getSelection();
      let hasSelection = false;
      if (selection && selection.rangeCount > 0) {
        hasSelection = selection.toString().length > 0;
      }
      const info = getSelectionLinkInfo();
      setSelectionInfo({ ...info, hasSelection });
    };
    document.addEventListener("selectionchange", updateSelectionInfo);
    return () => {
      document.removeEventListener("selectionchange", updateSelectionInfo);
    };
  }, []);

  useEffect(() => {
    const preventCaretInMention = () => {
      const selection = window.getSelection();
      if (!selection.rangeCount) return;
      const node = selection.anchorNode;
      // If caret is inside a mention span, move it after the mention
      if (node?.parentElement?.classList?.contains("mention")) {
        const mentionSpan = node.parentElement;
        const range = document.createRange();
        if (mentionSpan.nextSibling) {
          range.setStart(mentionSpan.nextSibling, 0);
        } else {
          range.setStartAfter(mentionSpan);
        }
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
      }
    };
    document.addEventListener("selectionchange", preventCaretInMention);
    return () => {
      document.removeEventListener("selectionchange", preventCaretInMention);
    };
  }, []);

  const showMentionDropdown = useCallback(
    (searchTerm, range) => {
      const filtered = users.filter(
        (user) =>
          user.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (user.label &&
            user.label.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (user.mail &&
            user.mail.toLowerCase().includes(searchTerm.toLowerCase()))
      );

      setFilteredUsers(filtered);
      setSelectedIndex(0);
      setShowMentions(filtered.length > 0);

      // Calculate position
      if (containerRef.current && range) {
        try {
          const rect = range.getBoundingClientRect();
          const containerRect = containerRef.current.getBoundingClientRect();

          // Ensure dropdown is always fully visible within the container
          let top = rect.bottom - containerRect.top + 5;
          let left = rect.left - containerRect.left;

          // Dropdown height estimate (maxHeight: 200px)
          const dropdownHeight = 200;
          const containerHeight = containerRect.height;

          // If dropdown would be cut off at the top, show below the editor
          if (top < 0) top = 10;
          // If dropdown would overflow bottom, show above the caret
          if (top + dropdownHeight > containerHeight) {
            top = Math.max(containerHeight - dropdownHeight - 10, 10);
          }

          setMentionPosition({
            top,
            left: Math.max(left, 10),
          });
        } catch (error) {
          setMentionPosition({ top: 10, left: 10 }); // fallback position
        }
      }
    },
    [users]
  );

  const handleInput = useCallback(
    (e) => {
      let content = e.target.innerHTML;

      // Treat <br> or empty/whitespace as empty string
      if (
        !content ||
        content === "<br>" ||
        content.replace(/<br\s*\/?>/gi, "").trim() === ""
      ) {
        content = "";
        e.target.innerHTML = ""; // Clear the editor visually as well
      }

      onChange(content);

      // Sync selectedMentions with mentions present in the editor
      if (editorRef.current) {
        const mentionSpans = editorRef.current.querySelectorAll(".mention");
        const presentIds = Array.from(mentionSpans).map((span) =>
          span.getAttribute("data-mention-id")
        );
        setSelectedMentions((prev) => {
          const filtered = prev.filter((m) => presentIds.includes(m.mentionId));
          if (filtered.length !== prev.length) {
            onMentionsChange(filtered);
          }
          return filtered;
        });
      }

      // Store current selection
      const selection = window.getSelection();
      if (selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);

        // Get text content from the editor
        const textContent = editorRef.current.textContent || "";
        const cursorOffset = getCaretPosition(editorRef.current);

        if (cursorOffset !== -1) {
          const textBeforeCursor = textContent.substring(0, cursorOffset);

          const latestAt = textBeforeCursor.lastIndexOf("@");
          const charBeforeAt =
            latestAt > 0 ? textBeforeCursor[latestAt - 1] : " ";
          const isSpaceBeforeAt =
            charBeforeAt === " " || charBeforeAt === "\u00A0";
          const shouldTrigger =
            latestAt !== -1 &&
            cursorOffset > latestAt &&
            (isSpaceBeforeAt || latestAt === 0);

          if (shouldTrigger) {
            // If dropdown is closed or atPosition is different, update atPosition and show dropdown
            if (!showMentions || atPosition !== latestAt) {
              setAtPosition(latestAt);
            }
            const searchTerm = textBeforeCursor.substring(latestAt + 1);
            showMentionDropdown(searchTerm, range);
          } else if (atPosition !== null) {
            // If dropdown is open, keep using the saved atPosition
            const searchTerm = textBeforeCursor.substring(atPosition + 1);

            // --- CLOSE DROPDOWN IF INITIAL @ IS REMOVED OR MOVED ---
            const currentText = editorRef.current.textContent || "";
            const isInitialAtPresent =
              atPosition < currentText.length &&
              currentText[atPosition] === "@" &&
              (atPosition === 0 ||
                currentText[atPosition - 1] === " " ||
                currentText[atPosition - 1] === "\u00A0");

            if (!isInitialAtPresent) {
              setShowMentions(false);
              setAtPosition(null);
              return;
            }

            // Only close if user types space, newline, or nbsp after @
            if (
              searchTerm.includes(" ") ||
              searchTerm.includes("\n") ||
              searchTerm.includes("\u00A0")
            ) {
              setShowMentions(false);
              setAtPosition(null);
              return;
            }

            showMentionDropdown(searchTerm, range);
          } else {
            setShowMentions(false);
          }
        }
      }
    },
    [
      onChange,
      selectedMentions,
      onMentionsChange,
      showMentions,
      atPosition,
      showMentionDropdown,
    ]
  );

  // Helper function to get caret position in contentEditable
  const getCaretPosition = (element) => {
    let caretOffset = 0;
    const selection = window.getSelection();

    if (selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      const preCaretRange = range.cloneRange();
      preCaretRange.selectNodeContents(element);
      preCaretRange.setEnd(range.endContainer, range.endOffset);
      caretOffset = preCaretRange.toString().length;
    }

    return caretOffset;
  };

  const insertMention = useCallback(
    (user) => {
      if (!editorRef.current) return;
      const selection = window.getSelection();
      if (!selection.rangeCount) return;

      const textContent = editorRef.current.textContent || "";
      const isAtStart = getCaretPosition(editorRef.current) === 1;

      // Create mention span
      const mentionText = `@${user.user_name}`;
      const mentionId = `mention-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 11)}`;
      const mentionSpan = document.createElement("span");
      mentionSpan.className = "mention";
      mentionSpan.contentEditable = "false";
      mentionSpan.setAttribute("data-user-id", user.id);
      mentionSpan.setAttribute("data-user-name", user.user_name);
      mentionSpan.setAttribute("data-mention-id", mentionId);
      mentionSpan.style.backgroundColor = "#e6f3ff";
      mentionSpan.style.color = "#007acc";
      mentionSpan.style.borderRadius = "4px";
      mentionSpan.style.padding = "2px 4px";
      mentionSpan.style.margin = "0 2px";
      mentionSpan.style.fontWeight = "500";
      mentionSpan.style.display = "inline-block";
      mentionSpan.textContent = mentionText;
      // Special case: editor is empty or mention is at the very beginning
      if (isAtStart || editorRef.current.innerText.trim() === "") {
        editorRef.current.innerHTML = ""; // Clear editor

        // Optional: wrap in paragraph
        const p = document.createElement("p");

        // Insert a non-breaking space (needed for formatting like lists to work)
        const nbsp = document.createTextNode("\u00A0"); // &nbsp;
        p.appendChild(nbsp);

        // Insert the mention
        p.appendChild(mentionSpan);

        // Insert a ZWSP after mention so we can move the caret
        const zwsp = document.createTextNode("\u200B"); // ZWSP to position cursor
        p.appendChild(zwsp);

        editorRef.current.appendChild(p);

        // Set cursor after ZWSP
        const range = document.createRange();
        range.setStartAfter(zwsp);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
        editorRef.current.focus();
        onChange(editorRef.current.innerHTML);
      } else {
        // General case: insert based on current range and atPosition
        if (atPosition === null || atPosition >= textContent.length) return;

        let chars = 0;
        let startNode = null,
          startOffset = 0;
        let endNode = null,
          endOffset = 0;

        const findNodesForAtPosition = (node) => {
          if (!node) return;
          if (node.nodeType === Node.TEXT_NODE) {
            if (
              chars <= atPosition &&
              chars + node.textContent.length >= atPosition
            ) {
              startNode = node;
              startOffset = atPosition - chars;
            }
            const caretOffset = getCaretPosition(editorRef.current);
            if (
              chars <= caretOffset &&
              chars + node.textContent.length >= caretOffset
            ) {
              endNode = node;
              endOffset = caretOffset - chars;
            }
            chars += node.textContent.length;
          } else {
            for (let i = 0; i < node.childNodes.length; i++) {
              findNodesForAtPosition(node.childNodes[i]);
            }
          }
        };
        findNodesForAtPosition(editorRef.current);

        if (!startNode || !endNode) return;

        // Create a range from atPosition to caret
        const mentionRange = document.createRange();
        mentionRange.setStart(startNode, startOffset);
        mentionRange.setEnd(endNode, endOffset);

        // Remove the text between atPosition and caret
        mentionRange.deleteContents();

        // Insert mention
        mentionRange.insertNode(mentionSpan);

        // Add a space after the mention
        const spaceNode = document.createTextNode("\u200B");
        mentionSpan.parentNode.insertBefore(spaceNode, mentionSpan.nextSibling);

        // Move caret after the mention
        setTimeout(() => {
          const sel = window.getSelection();
          const range = document.createRange();
          if (spaceNode) {
            range.setStartAfter(spaceNode);
          } else {
            range.setStartAfter(mentionSpan);
          }
          range.collapse(true);
          sel.removeAllRanges();
          sel.addRange(range);
          editorRef.current.focus();
          onChange(editorRef.current.innerHTML);
        }, 10);
      }

      // Update mention state
      const newMention = {
        id: user.id,
        user_name: user.user_name,
        label: user.label,
        type: user.type,
        mentionId: mentionId,
      };

      setSelectedMentions((prev) => {
        const exists = prev.some((m) => m.id === newMention.id);
        const updated = exists ? prev : [...prev, newMention];
        onMentionsChange(updated);
        return updated;
      });

      setShowMentions(false);
      setAtPosition(null);
    },
    [onChange, atPosition, onMentionsChange]
  );

  const handleUserClick = useCallback(
    (user, event) => {
      event.preventDefault();
      event.stopPropagation();
      insertMention(user);
    },
    [insertMention]
  );

  const handleKeyDown = useCallback(
    (e) => {
      if (showMentions) {
        switch (e.key) {
          case "ArrowDown":
            e.preventDefault();
            setSelectedIndex((prev) =>
              prev < filteredUsers.length - 1 ? prev + 1 : 0
            );
            break;
          case "ArrowUp":
            e.preventDefault();
            setSelectedIndex((prev) =>
              prev > 0 ? prev - 1 : filteredUsers.length - 1
            );
            break;
          case "Enter":
          case "Tab":
            e.preventDefault();
            if (filteredUsers[selectedIndex]) {
              insertMention(filteredUsers[selectedIndex]);
            }
            break;
          case "Escape":
            setShowMentions(false);
            break;
        }
      }
    },
    [showMentions, filteredUsers, selectedIndex, insertMention]
  );

  const execCommand = (command, value = null) => {
    const selection = window.getSelection();
    if (!selection.rangeCount) return;

    const range = selection.getRangeAt(0);

    // Use document.execCommand for formatting commands
    if (
      [
        "bold",
        "italic",
        "underline",
        "insertUnorderedList",
        "insertOrderedList",
      ].includes(command)
    ) {
      document.execCommand(command, false, value);
      editorRef.current.focus();
      onChange(editorRef.current.innerHTML);
      return;
    }

    if (command === "createLink") {
      let url = value;
      if (!/^https?:\/\//i.test(url)) {
        url = "https://" + url;
      }
      const link = document.createElement("a");
      link.href = url;
      link.classList = "cursor-pointer";
      link.target = "_blank";
      link.textContent = range.toString();
      range.deleteContents();
      range.insertNode(link);

      // Insert a space after the link to prevent extension
      const spaceNode = document.createTextNode(" ");
      link.parentNode.insertBefore(spaceNode, link.nextSibling);

      setTimeout(() => {
        const links = editorRef.current.querySelectorAll("a");
        links.forEach((link) => {
          link.style.color = "#007acc";
          link.style.textDecoration = "underline";
        });
      }, 10);
    }

    if (command === "unlink") {
      const selection = window.getSelection();
      if (!selection.rangeCount) return;
      const range = selection.getRangeAt(0);

      // If selection is collapsed (cursor only), remove link at cursor
      if (range.collapsed) {
        let node = range.startContainer;
        while (node && node !== editorRef.current) {
          if (node.nodeType === Node.ELEMENT_NODE && node.tagName === "A") {
            const parent = node.parentNode;
            const textNode = document.createTextNode(node.textContent);
            parent.replaceChild(textNode, node);

            // Move caret after the text node
            const newRange = document.createRange();
            newRange.setStartAfter(textNode);
            newRange.collapse(true);
            selection.removeAllRanges();
            selection.addRange(newRange);
            break;
          }
          node = node.parentNode;
        }
      } else {
        // If selection, remove links only in the selected range
        const fragment = range.extractContents();
        const links = fragment.querySelectorAll("a");
        links.forEach((link) => {
          const textNode = document.createTextNode(link.textContent);
          link.parentNode.replaceChild(textNode, link);
        });
        range.insertNode(fragment);

        // Reselect the unlinked text
        const newRange = document.createRange();
        newRange.selectNodeContents(fragment);
        selection.removeAllRanges();
        selection.addRange(newRange);
      }
      editorRef.current.focus();
      onChange(editorRef.current.innerHTML);
      return;
    }

    // Ensure consistent styling for all mentions
    setTimeout(() => {
      const allMentions = editorRef.current.querySelectorAll(".mention");
      allMentions.forEach((mention) => {
        mention.style.backgroundColor = "#e6f3ff";
        mention.style.color = "#007acc";
      });
    }, 10);

    editorRef.current.focus();
    onChange(editorRef.current.innerHTML);
  };

  // Helper function to check if selection contains any links
  const getSelectionLinkInfo = () => {
    const selection = window.getSelection();
    if (!selection.rangeCount) return { hasLinks: false, isAllLinked: false };

    const range = selection.getRangeAt(0);

    // Check if selection is collapsed (no text selected)
    if (range.collapsed) {
      // Check if cursor is inside a link
      let node = range.commonAncestorContainer;
      while (node && node !== editorRef.current) {
        if (node.nodeType === Node.ELEMENT_NODE && node.tagName === "A") {
          return { hasLinks: true, isAllLinked: true };
        }
        node = node.parentNode;
      }
      return { hasLinks: false, isAllLinked: false };
    }

    // For text selection, check if it contains any links
    const fragment = range.cloneContents();
    const links = fragment.querySelectorAll("a");
    const hasLinks = links.length > 0;

    // Check if the entire selection is within a single link
    let startNode = range.startContainer;
    let endNode = range.endContainer;

    // Find the link ancestor for start and end nodes
    const findLinkAncestor = (node) => {
      while (node && node !== editorRef.current) {
        if (node.nodeType === Node.ELEMENT_NODE && node.tagName === "A") {
          return node;
        }
        node = node.parentNode;
      }
      return null;
    };

    const startLink = findLinkAncestor(startNode);
    const endLink = findLinkAncestor(endNode);

    // Selection is all linked if both start and end are in the same link
    const isAllLinked = startLink && endLink && startLink === endLink;

    return { hasLinks, isAllLinked };
  };

  const toggleLink = () => {
    const selection = window.getSelection();
    if (!selection.rangeCount) return;

    const { hasLinks, isAllLinked } = getSelectionLinkInfo();

    // If selection is all linked, unlink it
    if (isAllLinked) {
      execCommand("unlink");
      return;
    }

    // If no text is selected, alert user
    if (selection.toString().length === 0) {
      ToastMessages("Please select some text first to create a link.", true);
      return;
    }

    // If selection contains mixed content (some linked, some not),
    // just unlink all links in the selection and do NOT prompt for a new link
    if (hasLinks) {
      // Remove existing links within the selection
      const range = selection.getRangeAt(0);
      const fragment = range.extractContents();

      // Remove all link tags from the fragment while preserving text
      const links = fragment.querySelectorAll("a");
      links.forEach((link) => {
        const textNode = document.createTextNode(link.textContent);
        link.parentNode.replaceChild(textNode, link);
      });

      // Put the content back
      range.insertNode(fragment);

      // Re-select the text
      const newRange = document.createRange();
      newRange.selectNodeContents(fragment);
      selection.removeAllRanges();
      selection.addRange(newRange);

      // Only unlink, do not prompt for new link
      return;
    }

    // If no links in selection, show popup for new link
    // Save current selection range so we can restore it after the modal opens
    try {
      const sel = window.getSelection();
      if (sel?.rangeCount) {
        savedRangeRef.current = sel.getRangeAt(0).cloneRange();
      }
    } catch (e) {
      savedRangeRef.current = null;
    }

    setShowLinkPopup(true);
  };

  const handleLinkPopupSubmit = () => {
    if (linkSubmittedRef.current) return; // guard against double call
    if (!linkValue) return;

    // Restore previous selection range (the browser may have cleared it when modal opened)
    try {
      const sel = window.getSelection();
      sel.removeAllRanges();
      if (savedRangeRef.current) {
        sel.addRange(savedRangeRef.current);
      }
    } catch (e) {
      // ignore
    }

    linkSubmittedRef.current = true;
    execCommand("createLink", linkValue);

    // cleanup
    savedRangeRef.current = null;
    setTimeout(() => {
      linkSubmittedRef.current = false;
    }, 300);
  };
  // Make links clickable when Ctrl/Cmd is held
  const handleEditorClick = (e) => {
    // const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
    // const isCtrlOrCmd = isMac ? e.metaKey : e.ctrlKey;
    const target = e.target;
    if (target.tagName === "A") {
      window.open(target.href, "_blank");
      e.preventDefault();
    }
  };

  return (
    <div
      ref={containerRef}
      className={disable && "disable"}
      style={{ position: "relative", ...editorStyle }}
    >
      {/* Toolbar */}
      <div className={`font-[400] top-label`}>
        {label}
        {required ? <sup className="ondc-required text-[#e12e2e]"> *</sup> : ""}
      </div>
      <div
        style={{
          border: "1px solid #ccc",
          borderBottom: "none",
          borderRadius: "4px 4px 0 0",
          padding: "8px",
          backgroundColor: "#f8f9fa",
          display: "flex",
          flexWrap: "wrap",
          gap: "2px",
        }}
      >
        <ToolbarButton onClick={() => execCommand("bold")} title="Bold">
          <strong>B</strong>
        </ToolbarButton>
        <ToolbarButton onClick={() => execCommand("italic")} title="Italic">
          <em>I</em>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => execCommand("underline")}
          title="Underline"
        >
          <u>U</u>
        </ToolbarButton>
        <div style={{ borderLeft: "1px solid #ddd", margin: "0 4px" }} />
        <ToolbarButton
          onClick={() => {
            editorRef.current && editorRef.current.focus();
            execCommand("insertUnorderedList");
          }}
          title="Bullet List"
        >
          • List
        </ToolbarButton>
        <ToolbarButton
          onClick={() => {
            editorRef.current && editorRef.current.focus();
            execCommand("insertOrderedList");
          }}
          title="Numbered List"
        >
          1. List
        </ToolbarButton>
        <div style={{ borderLeft: "1px solid #ddd", margin: "0 4px" }} />
        <ToolbarButton
          onClick={toggleLink}
          title={
            selectionInfo.isAllLinked
              ? "Remove link"
              : selectionInfo.hasLinks
              ? "Remove link"
              : selectionInfo.hasSelection
              ? "Add link"
              : "Select the text to add link"
          }
        >
          {selectionInfo.isAllLinked
            ? "🔗✖ Unlink"
            : selectionInfo.hasLinks
            ? "🔗✖ Unlink"
            : selectionInfo.hasSelection
            ? "🔗 Link"
            : "🔗 Select to link"}
        </ToolbarButton>
        <div style={{ borderLeft: "1px solid #ddd", margin: "0 4px" }} />
        {/* <ToolbarButton onClick={() => execCommand("undo")} title="Undo">
            ↶ Undo
          </ToolbarButton>
          <ToolbarButton onClick={() => execCommand("redo")} title="Redo">
            ↷ Redo
          </ToolbarButton> */}
      </div>

      {/* Editor */}
      <div>
        <div
          ref={editorRef}
          className="mention-editor-container"
          contentEditable={!disable}
          onInput={handleInput}
          onKeyDown={handleKeyDown}
          onClick={handleEditorClick}
          suppressContentEditableWarning={true}
          style={{
            minHeight: "150px",
            padding: "12px",
            border: "1px solid #ccc",
            borderRadius: "0 0 4px 4px",
            fontSize: "14px",
            fontFamily: "inherit",
            outline: "none",
            lineHeight: "1.4",
            backgroundColor: "white",
          }}
          data-placeholder="Type @ to mention someone..."
        />
        {showLinkPopup && (
          <CommonPopup
            title={"Enter Link"}
            setShowInfo={(val) => {
              setShowLinkPopup(val);
              setLinkValue("");
            }}
            descriptionClass="justify-center flex"
            submitBtn={true}
            callbackFn={handleLinkPopupSubmit}
            btnOne="Add"
            btnOneClass={`${!pattern.test(linkValue) ? "disable" : ""}`}
          >
            <div style={{ width: "100%" }}>
              <TextInput
                value={linkValue}
                onChange={(e) => setLinkValue(e.target.value)}
                placeholder="Enter link..."
                maxLength={250}
                validationType="url"
                errorMessage="Please enter valid URL"
              />
            </div>
          </CommonPopup>
        )}
      </div>

      {/* Mentions Dropdown */}
      {showMentions && (
        <div
          style={{
            position: "absolute",
            top: mentionPosition.top,
            left: mentionPosition.left,
            backgroundColor: "white",
            border: "1px solid #ccc",
            borderRadius: "4px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            maxHeight: "200px",
            overflowY: "auto",
            zIndex: 1000,
            minWidth: "250px",
          }}
        >
          {filteredUsers.map((user, index) => (
            <div
              key={user.id}
              onClick={(e) => handleUserClick(user, e)}
              onMouseDown={(e) => e.preventDefault()} // Prevent editor losing focus
              style={{
                padding: "12px 16px",
                cursor: "pointer",
                borderBottom:
                  index < filteredUsers.length - 1 ? "1px solid #eee" : "none",
                backgroundColor: index === selectedIndex ? "#e6f3ff" : "white",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
              onMouseEnter={() => setSelectedIndex(index)}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  backgroundColor: "#007acc",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  fontWeight: "600",
                  flexShrink: 0,
                }}
              >
                {user.user_name.charAt(0).toUpperCase()}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontWeight: "600",
                    color: "#333",
                    fontSize: "14px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {user.user_name}
                </div>
                {user.label && (
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#666",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {user.label}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <style>{`
        [data-placeholder]:empty::before {
          content: attr(data-placeholder);
          color: #999;
          font-style: italic;
          pointer-events: none;
        }
        .mention {
          background-color: #e6f3ff !important;
          color: #007acc !important;
          border-radius: 4px !important;
          padding: 2px 4px !important;
          margin: 0 2px !important;
          font-weight: 500 !important;
          display: inline-block !important;
        }
        /* Scoped styles for this component only */
        .mention-editor-container a {
          color: #007acc !important;
          text-decoration: underline !important;
        }
        .mention-editor-container a:hover {
          color: #0056b3 !important;
        }
        .mention-editor-container ul {
          padding-left: 20px !important;
          margin: 10px 0 !important;
        }
        .mention-editor-container ol {
          padding-left: 20px !important;
          margin: 10px 0 !important;
        }
        .mention-editor-container li {
          margin: 5px 0 !important;
          list-style-position: outside !important;
        }
        .mention-editor-container ul li {
          list-style-type: disc !important;
        }
        .mention-editor-container ol li {
          list-style-type: decimal !important;
        }
        /* Allow pointer events for links even when editor is disabled */
        .disable .mention-editor-container {
          pointer-events: none;
          user-select: none;
          font-weight: 700;
          color: #000;
        }
        .disable .mention-editor-container a {
          pointer-events: auto !important;
          user-select: auto !important;
          color: #007acc !important;
          text-decoration: underline !important;
        }
      `}</style>
    </div>
  );
};

CKEditorWithMentions.propTypes = {
  users: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      user_name: PropTypes.string.isRequired,
      label: PropTypes.string,
    })
  ).isRequired,
  initialData: PropTypes.string,
  onChange: PropTypes.func,
  editorStyle: PropTypes.object,
  onMentionsChange: PropTypes.func,
};

export default CKEditorWithMentions;
