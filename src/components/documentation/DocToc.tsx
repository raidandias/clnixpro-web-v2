import React, { type FC } from 'react';

interface Heading {
  id?: string;
  title?: string;
  items?: Heading[];
}

interface HeadingsProps {
  headings?: Heading[];
  activeId?: string;
}

const Headings: FC<HeadingsProps> = ({ headings, activeId }) => (
  <div className="lg:ps-6 ltablet:ps-0">
    <div className="mb-4">
      <p className="font-sans text-xs uppercase text-muted-800 dark:text-muted-100">
        On this page
      </p>
    </div>
    <ul className="relative">
      {headings !== undefined &&
        headings.map((heading) => (
          <li
            key={heading.id}
            className={`${
              heading.id === activeId
                ? 'border-primary-500 text-primary-500 dark:border-primary-500'
                : 'text-muted-400'
            } flex h-7 min-w-[140px] items-center border-e-2 border-muted-200 font-sans text-sm dark:border-muted-800 lg:min-w-[160px]`}
          >
            <a
              href={`#${heading.id}`}
              onClick={(e) => {
                e.preventDefault();
                const targetHeading = document.querySelector(`#${heading.id}`);
                if (targetHeading !== null) {
                  targetHeading.scrollIntoView({
                    behavior: 'smooth',
                  });
                }
              }}
            >
              {heading.title}
            </a>
            {heading.items !== undefined && heading.items.length > 0 && (
              <ul>
                {heading.items.map((child) => (
                  <li
                    key={child.id}
                    className={child.id === activeId ? 'text-primary-500' : ''}
                  >
                    <a
                      href={`#${child.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const targeChild = document.querySelector(
                          `#${child.id}`,
                        );
                        if (targeChild !== null) {
                          targeChild.scrollIntoView({
                            behavior: 'smooth',
                          });
                        }
                      }}
                    >
                      {child.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
    </ul>
  </div>
);

/**
 * Dynamically generates the table of contents list, using any H2s and H3s it can find in the main text
 */
const useHeadingsData = () => {
  const [nestedHeadings, setNestedHeadings] = React.useState<Heading[]>([]);

  React.useEffect(() => {
    const headingElements: Heading[] = Array.from(
      document.querySelectorAll(
        'div#documentation-content h3, div#documentation-content h4',
      ),
    );

    // Created a list of headings, with H4s nested
    const newNestedHeadings = getNestedHeadings(headingElements);
    setNestedHeadings(newNestedHeadings);
  }, []);

  return { nestedHeadings };
};

const getNestedHeadings = (headingElements: Heading[]) => {
  const nestedHeadings: Heading[] = [];

  headingElements.forEach((heading, index) => {
    const { innerText: title, id } = heading as HTMLHeadingElement;

    if ((heading as HTMLHeadingElement).nodeName === 'H3') {
      nestedHeadings.push({ id, title });
    } else if (
      (heading as HTMLHeadingElement).nodeName === 'H4' &&
      nestedHeadings.length > 0
    ) {
      nestedHeadings[nestedHeadings.length - 1].items?.push({
        id,
        title,
      });
    }
  });

  return nestedHeadings;
};

const useIntersectionObserver = (setActiveId: any) => {
  const headingElementsRef = React.useRef({});
  React.useEffect(() => {
    const callback = (headings: any) => {
      headingElementsRef.current = headings.reduce(
        (map: any, headingElement: any) => {
          map[headingElement.target.id] = headingElement;
          return map;
        },
        headingElementsRef.current,
      );

      // Get all headings that are currently visible on the page
      const visibleHeadings: any[] = [];
      Object.keys(headingElementsRef.current).forEach((key) => {
        const headingElement: any =
          headingElementsRef.current[key as keyof Object];
        if (headingElement.isIntersecting) visibleHeadings.push(headingElement);
      });

      const getIndexFromId = (id: string) =>
        headingElements.findIndex((heading) => heading.id === id);

      // If there is only one visible heading, this is our "active" heading
      if (visibleHeadings.length === 1) {
        setActiveId(visibleHeadings[0].target.id);
        // If there is more than one visible heading,
        // choose the one that is closest to the top of the page
      } else if (visibleHeadings.length > 1) {
        const sortedVisibleHeadings = visibleHeadings.sort(
          (a, b) => getIndexFromId(a.target.id) - getIndexFromId(b.target.id),
        );

        setActiveId(sortedVisibleHeadings[0].target.id);
      }
    };

    const observer = new IntersectionObserver(callback, {
      root: document.querySelector('iframe'),
      rootMargin: '200px',
    });

    const headingElements = Array.from(
      document.querySelectorAll(
        '#documentation-content h3, #documentation-content h4',
      ),
    );

    headingElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [setActiveId]);
};

/**
 * Renders the table of contents.
 */
const DocToc = () => {
  const [activeId, setActiveId] = React.useState();
  const { nestedHeadings } = useHeadingsData();
  useIntersectionObserver(setActiveId);

  return (
    <nav aria-label="Table of contents" className="fixed">
      <Headings headings={nestedHeadings} activeId={activeId} />
    </nav>
  );
};

export default DocToc;
