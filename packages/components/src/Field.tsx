import { type ComponentProps, type ReactNode, useId } from "react";
import { cx } from "./cx.ts";

/**
 * What every form control takes besides the native props of its control. The label, the hint and the
 * error are tied to the control for screen readers. An `id` given by the consumer is kept.
 */
export interface FieldProps {
  label: ReactNode;
  /** A sentence under the control. */
  hint?: ReactNode;
  /** What is wrong, announced as soon as it appears, and the control marked invalid. */
  error?: ReactNode;
}

export type TextInputProps = FieldProps & Omit<ComponentProps<"input">, "type"> & { type?: "text" | "password" | "email" | "url" | "number" | "search" };
export type TextAreaProps = FieldProps & ComponentProps<"textarea">;
export type SelectProps = FieldProps &
  ComponentProps<"select"> & {
    /** The choices, as an app that writes no page element itself gives them; or `<option>` children. */
    options?: readonly { readonly value: string; readonly label: string }[];
  };
export type CheckboxProps = FieldProps & Omit<ComponentProps<"input">, "type">;

function useField({ hint, error }: Omit<FieldProps, "label">, given?: string) {
  const own = useId();
  const id = given ?? own;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return { id, control: { id, "aria-describedby": describedBy, "aria-invalid": error ? true : undefined } };
}

function Notes({ id, hint, error }: { id: string; hint?: ReactNode; error?: ReactNode }) {
  return (
    <>
      {hint && (
        <p id={`${id}-hint`} className="wic-field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="wic-field-error" role="alert">
          <span aria-hidden="true">✕</span>
          {error}
        </p>
      )}
    </>
  );
}

/** A text box with its label. */
export function TextInput({ label, hint, error, className, type = "text", ...rest }: TextInputProps) {
  const { id, control } = useField({ hint, error }, rest.id);
  return (
    <div className={cx("wic-field", className)}>
      <label htmlFor={id} className="wic-label">
        {label}
      </label>
      <input type={type} {...rest} {...control} className="wic-input wic-focus" />
      <Notes id={id} hint={hint} error={error} />
    </div>
  );
}

/** A text box of several lines with its label; three rows by default. */
export function TextArea({ label, hint, error, className, rows = 3, ...rest }: TextAreaProps) {
  const { id, control } = useField({ hint, error }, rest.id);
  return (
    <div className={cx("wic-field", className)}>
      <label htmlFor={id} className="wic-label">
        {label}
      </label>
      <textarea rows={rows} {...rest} {...control} className="wic-input wic-textarea wic-focus" />
      <Notes id={id} hint={hint} error={error} />
    </div>
  );
}

/** A native select with its label. It takes `options`, or native `<option>` children. */
export function Select({ label, hint, error, className, options, children, ...rest }: SelectProps) {
  const { id, control } = useField({ hint, error }, rest.id);
  return (
    <div className={cx("wic-field", className)}>
      <label htmlFor={id} className="wic-label">
        {label}
      </label>
      <select {...rest} {...control} className="wic-input wic-select wic-focus">
        {options?.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
        {children}
      </select>
      <Notes id={id} hint={hint} error={error} />
    </div>
  );
}

/** A checkbox with its label beside it. */
export function Checkbox({ label, hint, error, className, ...rest }: CheckboxProps) {
  const { id, control } = useField({ hint, error }, rest.id);
  return (
    <div className={cx("wic-field", "wic-check", className)}>
      <input type="checkbox" {...rest} {...control} className="wic-check-box wic-focus" />
      <label htmlFor={id} className="wic-check-label">
        {label}
      </label>
      <Notes id={id} hint={hint} error={error} />
    </div>
  );
}

export type SwitchProps = CheckboxProps;

/** A setting that is on or off: a checkbox announced as a switch. */
export function Switch({ label, hint, error, className, ...rest }: SwitchProps) {
  const { id, control } = useField({ hint, error }, rest.id);
  return (
    <div className={cx("wic-field", "wic-check", "wic-switch", className)}>
      <input type="checkbox" role="switch" {...rest} {...control} className="wic-switch-track wic-focus" />
      <label htmlFor={id} className="wic-check-label">
        {label}
      </label>
      <Notes id={id} hint={hint} error={error} />
    </div>
  );
}

/**
 * The fields below tell password managers what they hold, through a type and an `autocomplete` they
 * fix. `name` is the key of the value in a submitted form: the consumer may replace the default.
 */
type CredentialProps = FieldProps & Omit<ComponentProps<"input">, "type" | "autoComplete">;

export type AccountFieldProps = CredentialProps & {
  /** `email` by default, or `text`. */
  type?: "email" | "text";
  /** The person types the identifier of an account they are creating, not of one they have. */
  creating?: boolean;
};
export type CurrentPasswordFieldProps = CredentialProps;
export type NewPasswordFieldProps = CredentialProps;
export type SecretFieldProps = FieldProps & Omit<ComponentProps<"input">, "type" | "autoComplete">;

/**
 * The identifier of the person's own account, which a password manager stores as the username. An
 * email address for a new account asks for an email, so that the manager offers the person's
 * addresses rather than a username.
 */
export function AccountField({ type = "email", creating = false, name = "username", ...rest }: AccountFieldProps) {
  const autoComplete = creating && type === "email" ? "email" : "username";
  return <TextInput autoCapitalize="none" spellCheck={false} {...rest} type={type} name={name} autoComplete={autoComplete} />;
}

/** The person's current password, which a password manager fills. */
export function CurrentPasswordField({ name = "current-password", ...rest }: CurrentPasswordFieldProps) {
  return <TextInput {...rest} type="password" name={name} autoComplete="current-password" />;
}

/** A password the person chooses. Its `minLength` and `maxLength` also become the `passwordrules` that managers follow when they generate one. */
export function NewPasswordField({ minLength, maxLength, name = "new-password", ...rest }: NewPasswordFieldProps) {
  const rules = [minLength !== undefined && `minlength: ${minLength};`, maxLength !== undefined && `maxlength: ${maxLength};`].filter(Boolean).join(" ");
  return <TextInput {...rest} {...(rules ? { passwordrules: rules } : {})} minLength={minLength} maxLength={maxLength} type="password" name={name} autoComplete="new-password" />;
}

/** The opt-out attribute of each common password manager: 1Password, LastPass, Bitwarden and Dashlane. */
const MANAGERS_IGNORE = { "data-1p-ignore": "", "data-lpignore": "true", "data-bwignore": "", "data-form-type": "other" };

/** A secret that is not the person's own password, such as an API token or a password set for someone else: password managers neither fill nor save it. */
export function SecretField(props: SecretFieldProps) {
  return <TextInput {...props} {...MANAGERS_IGNORE} type="password" autoComplete="off" />;
}
