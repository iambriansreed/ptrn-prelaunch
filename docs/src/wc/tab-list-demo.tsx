import checkCircleOutline from '@ptrn/icons/CheckCircleOutline.svg?raw';
import favorite from '@ptrn/icons/Favorite.svg?raw';
import favoriteBorder from '@ptrn/icons/FavoriteBorder.svg?raw';
import star from '@ptrn/icons/Star.svg?raw';
import starOutline from '@ptrn/icons/StarOutline.svg?raw';
import { cloneElement, isValidElement, ReactNode } from 'react';

/**
 * Icon helpers for the demos of the tab lists (TabGroup, SegmentedControl), whose options carry icons. The live demo
 * receives icons as React elements; the markup generator receives icon names and must answer synchronously, so it
 * writes out the raw markup of the icons the presets use and points at the file for any other.
 */
const RAW: Record<string, string> = {
    CheckCircleOutline: checkCircleOutline,
    Favorite: favorite,
    FavoriteBorder: favoriteBorder,
    Star: star,
    StarOutline: starOutline,
};

/** A React icon from the demo state with `slot` set, so the icon itself lands in the item's slot and takes its size. */
export function slottedIcon(icon: ReactNode, slot: string) {
    return isValidElement(icon) ? cloneElement(icon, { slot } as Record<string, unknown>) : null;
}

/** The markup for an icon name in an item's `slot`, or an empty string when there is none. */
export function iconSlotHtml(icon: unknown, slot: string) {
    if (typeof icon !== 'string' || !icon) return '';
    const raw = RAW[icon];
    return raw
        ? raw.trim().replace('<svg', `<svg slot="${slot}"`)
        : `<!-- <svg slot="${slot}">: the raw SVG of @ptrn/icons/${icon}.svg -->`;
}
