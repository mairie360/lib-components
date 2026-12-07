import React__default from 'react';

interface NotificationItem {
    id: string;
    title: string;
    message?: string;
    category: 'messages' | 'projects' | 'calendar' | 'other';
    read: boolean;
    href?: string;
    /** MAIR-1096: NotificationList makes the row a link only with `clickable: true` and a safe `href`. */
    clickable?: boolean;
    /** MAIR-1096: when it happened (ISO 8601); NotificationList groups by it and shows the relative time. */
    date?: string;
}
/** Frontend view port. A consumer must map a published backend contract to it. */
interface NotificationSource {
    list: (signal: AbortSignal) => Promise<NotificationItem[]>;
    markRead: (ids: string[]) => Promise<string[]>;
}
declare function NotificationCenter({ source, onClose, onUnreadCount }: {
    source?: NotificationSource;
    onClose: () => void;
    onUnreadCount?: (count: number) => void;
}): React__default.JSX.Element;

export { NotificationCenter as N, type NotificationItem as a, type NotificationSource as b };
