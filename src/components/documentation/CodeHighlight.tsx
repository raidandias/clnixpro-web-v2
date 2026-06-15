import React, { useState, type FC } from 'react';
import Editor from 'react-simple-code-editor';
import { highlight, languages } from 'prismjs/components/prism-core';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';

interface CodeHighlightProps {
  code: string;
}

const CodeHighlight: FC<CodeHighlightProps> = ({ code }) => {
  const [syntax, setSyntax] = useState(code);

  return (
    <div className="window">
      <div className="title-bar">
        <div className="title-buttons">
          <div className="title-button"></div>
          <div className="title-button"></div>
          <div className="title-button"></div>
        </div>
      </div>
      <div className="editor_wrap"></div>
      <div className="editor_wrap">
        <Editor
          value={syntax}
          onValueChange={(syntax) => setSyntax(syntax)}
          highlight={(syntax) => highlight(syntax, languages.js)}
          padding={10}
          className="overflow-x-auto"
          style={{
            fontFamily: '"Fira code", "Fira Mono", monospace',
            fontSize: 14,
          }}
        />
      </div>
    </div>
  );
};

export default CodeHighlight;
