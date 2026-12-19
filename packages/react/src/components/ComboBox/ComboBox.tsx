import './combo-box.scss';

    export type ComboBoxProps = {
        /**
         * The content of the combo-box.
         *
         * @required
         */
        children: string;
    };
    
    /**
     * Component description.
     *
     * @example
     *     import { ComboBox } from '@ptrn/react/ComboBox';
     *
     *     <ComboBox>Example ComboBox</ComboBox>
     *
     * @name ComboBox
     * @phase Dev
     * 
     */
    export function ComboBox({ children, variant }: ComboBoxProps) {
        return (
            <span data-ptrn="combo-box" data-variant={variant || undefined}>
                {children}
            </span>
        );
    }
    
    