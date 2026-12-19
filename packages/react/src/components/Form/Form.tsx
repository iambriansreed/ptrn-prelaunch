import './form.scss';

    export type FormProps = {
        /**
         * The content of the form.
         *
         * @required
         */
        children: string;
    };
    
    /**
     * Component description.
     *
     * @example
     *     import { Form } from '@ptrn/react/Form';
     *
     *     <Form>Example Form</Form>
     *
     * @name Form
     * @phase Dev
     * 
     */
    export function Form({ children, variant }: FormProps) {
        return (
            <span data-ptrn="form" data-variant={variant || undefined}>
                {children}
            </span>
        );
    }
    
    