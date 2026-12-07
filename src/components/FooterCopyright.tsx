type IFooterCopyrightProps = {
  site_name: string;
};

const FooterCopyright = (props: IFooterCopyrightProps) => (
  <p className="text-sm text-ink">
    © {new Date().getFullYear()}{' '}
    <a
      className="hover:underline hover:underline-offset-2"
      href={`https://${props.site_name}`}
    >
      {props.site_name}
    </a>
  </p>
);

export { FooterCopyright };
