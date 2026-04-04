import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FormRenderer from '../components/FormRenderer';

/**
 * FormRenderer 테스트
 *
 * 실패 원인 분석:
 *   - fields.map이 null을 반환 → switch 분기 미구현
 *   - 잘못된 컴포넌트가 렌더링됨 → 타입별 컴포넌트 매핑 미구현
 *   - onChange 미호출 → 이벤트 핸들러 전달 미구현
 *   - 에러 미표시 → errors props 전달 미구현
 */

const MOCK_FIELDS = [
  { type: 'text', name: 'username', label: '이름', placeholder: '이름 입력' },
  {
    type: 'select',
    name: 'role',
    label: '역할',
    options: [{ label: '관리자', value: 'admin' }],
  },
  { type: 'checkbox', name: 'agree', label: '동의합니다' },
];

const DEFAULT_VALUES = { username: '', role: '', agree: false };

describe('FormRenderer — 컴포넌트 렌더링', () => {
  it('text 필드에 input[type=text]를 렌더링한다', () => {
    render(
      <FormRenderer fields={MOCK_FIELDS} values={DEFAULT_VALUES} errors={{}} onChange={vi.fn()} />,
    );
    expect(screen.getByPlaceholderText('이름 입력')).toBeInTheDocument();
  });

  it('select 필드에 select 엘리먼트를 렌더링한다', () => {
    render(
      <FormRenderer fields={MOCK_FIELDS} values={DEFAULT_VALUES} errors={{}} onChange={vi.fn()} />,
    );
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('select 필드의 options가 렌더링된다', () => {
    render(
      <FormRenderer fields={MOCK_FIELDS} values={DEFAULT_VALUES} errors={{}} onChange={vi.fn()} />,
    );
    expect(screen.getByText('관리자')).toBeInTheDocument();
  });

  it('checkbox 필드에 checkbox input을 렌더링한다', () => {
    render(
      <FormRenderer fields={MOCK_FIELDS} values={DEFAULT_VALUES} errors={{}} onChange={vi.fn()} />,
    );
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  it('세 가지 필드가 모두 렌더링된다', () => {
    render(
      <FormRenderer fields={MOCK_FIELDS} values={DEFAULT_VALUES} errors={{}} onChange={vi.fn()} />,
    );
    expect(screen.getByText('이름')).toBeInTheDocument();
    expect(screen.getByText('역할')).toBeInTheDocument();
    expect(screen.getByText('동의합니다')).toBeInTheDocument();
  });
});

describe('FormRenderer — 에러 표시', () => {
  it('에러가 있는 필드에 에러 메시지가 표시된다', () => {
    render(
      <FormRenderer
        fields={MOCK_FIELDS}
        values={DEFAULT_VALUES}
        errors={{ username: '필수 입력 항목입니다.' }}
        onChange={vi.fn()}
      />,
    );
    expect(screen.getByText('필수 입력 항목입니다.')).toBeInTheDocument();
  });

  it('에러가 없는 필드에는 에러 메시지가 없다', () => {
    render(
      <FormRenderer fields={MOCK_FIELDS} values={DEFAULT_VALUES} errors={{}} onChange={vi.fn()} />,
    );
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('여러 필드의 에러가 동시에 표시된다', () => {
    render(
      <FormRenderer
        fields={MOCK_FIELDS}
        values={DEFAULT_VALUES}
        errors={{ username: '이름 에러', role: '역할 에러' }}
        onChange={vi.fn()}
      />,
    );
    expect(screen.getByText('이름 에러')).toBeInTheDocument();
    expect(screen.getByText('역할 에러')).toBeInTheDocument();
  });
});

describe('FormRenderer — onChange 이벤트', () => {
  it('text input 변경 시 onChange가 (name, value)로 호출된다', () => {
    const onChange = vi.fn();
    render(
      <FormRenderer fields={MOCK_FIELDS} values={DEFAULT_VALUES} errors={{}} onChange={onChange} />,
    );

    fireEvent.change(screen.getByPlaceholderText('이름 입력'), {
      target: { value: '홍길동' },
    });

    expect(onChange).toHaveBeenCalledWith('username', '홍길동');
  });

  it('select 변경 시 onChange가 (name, value)로 호출된다', () => {
    const onChange = vi.fn();
    render(
      <FormRenderer fields={MOCK_FIELDS} values={DEFAULT_VALUES} errors={{}} onChange={onChange} />,
    );

    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'admin' } });

    expect(onChange).toHaveBeenCalledWith('role', 'admin');
  });

  it('checkbox 변경 시 onChange가 (name, boolean)으로 호출된다', () => {
    const onChange = vi.fn();
    render(
      <FormRenderer fields={MOCK_FIELDS} values={DEFAULT_VALUES} errors={{}} onChange={onChange} />,
    );

    fireEvent.click(screen.getByRole('checkbox'));

    expect(onChange).toHaveBeenCalledWith('agree', true);
  });
});
