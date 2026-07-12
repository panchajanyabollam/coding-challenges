import {type Token} from './Token';

export type EditType = 'insert' | 'delete' | 'equal';

export interface Edit {
    type: EditType;
    left?: Token;
    right?: Token;
}