import React from "react";

type Props = {
  children: React.ReactNode;
  title?: string;
};

type State = {
  hasError: boolean;
  error?: Error;
};

export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div style={{ maxWidth: 720, margin: "40px auto", padding: "0 16px" }}>
        <h1>{this.props.title ?? "UI 미리보기"}</h1>
        <p style={{ marginTop: 8 }}>
          현재 앱 코드에서 에러가 발생해도 화면이 완전히 비지 않도록 폴백 UI를
          표시하고 있어요.
        </p>
        <div
          style={{
            marginTop: 16,
            padding: 12,
            border: "1px solid #ddd",
            borderRadius: 8,
            background: "#fafafa",
            fontFamily:
              'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
            fontSize: 13,
            whiteSpace: "pre-wrap",
          }}
        >
          {String(this.state.error?.message ?? "Unknown error")}
        </div>
        <p style={{ marginTop: 16 }}>
          다음 파일부터 구현하면 정상 UI가 렌더링됩니다.
        </p>
        <ul>
          <li>
            <code>src/hooks/useForm.ts</code>
          </li>
          <li>
            <code>src/utils/validators.ts</code>
          </li>
        </ul>
      </div>
    );
  }
}

