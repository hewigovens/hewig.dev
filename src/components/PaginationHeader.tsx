type IPaginationHeaderProps = {
  title: string;
  description: string;
};

const PaginationHeader = (props: IPaginationHeaderProps) => (
  <div>
    <h1 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-5xl sm:leading-tight">
      {props.title}
    </h1>

    <p className="mt-3 text-base text-muted">{props.description}</p>
  </div>
);

export { PaginationHeader };
