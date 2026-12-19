import { DateMemorable, DateMemorableProps } from '-/components/DateMemorable';
import { ComposedFieldProps, Fieldset, propsWithAria } from '-/components/Field';
import { useId } from '-/hooks/useId';

export type DateMemorableFieldProps = ComposedFieldProps<DateMemorableProps>;

/**
 * A field wrapper for the DateMemorable component: a fieldset whose legend names the three parts, with the helper text
 * or error message under them.
 *
 * @example
 *     import { DateMemorableField } from '@ptrn/react/DateMemorableField';
 *     import { EMPTY_DATE_MEMORABLE } from '@ptrn/react/DateMemorable';
 *
 *     () => {
 *         const [value, setValue] = useState(EMPTY_DATE_MEMORABLE);
 *
 *         return (
 *             <DateMemorableField
 *                 helperText="For example: January 19 2000"
 *                 label="Date of birth"
 *                 name="birthday"
 *                 onChange={setValue}
 *                 value={value}
 *             />
 *         );
 *     };
 *
 * @name DateMemorableField
 * @phase Dev
 *
 * @generated
 */
export function DateMemorableField({
    label,
    helperText,
    labelTrailing,
    errorMessage,
    style,
    id: idProp,
    ...controlProps
}: DateMemorableFieldProps) {
    const id = useId(idProp);
    return (
        <Fieldset
            controlId={id}
            errorMessage={errorMessage}
            helperText={helperText}
            label={label}
            labelTrailing={labelTrailing}
            required={controlProps.required}
            style={style}
        >
            <DateMemorable
                {...propsWithAria({ id, controlProps, errorMessage, helperText })}
                invalid={controlProps.invalid || !!errorMessage}
            />
        </Fieldset>
    );
}
