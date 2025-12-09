import React from "react";
import "./generictlist.css"

interface GenericListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

export const GenericList = <T,>({ items, renderItem }: GenericListProps<T>) => {
  return (
    <ul className="generic-list">
        {items.map((item, index) => (
            <li key={index} className="generic-list-item">
                {renderItem(item)}
            </li>
        ))}
    </ul>
  );
}