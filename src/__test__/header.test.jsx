
import { expect, test } from 'vitest'

import { render } from "@testing-library/preact";
import "@testing-library/jest-dom/vitest";

import resumeDataObj from "../components/defaultResumeDataTemplate";


import Header from "../components/Header";

const defaultTheme = { mainColors: { headerPrimaryColor: '#33ed' } };
const headerConfig = resumeDataObj.header;

test("renders a header component with the user's name", async () => {
  const { getByText } = render(<Header theme={defaultTheme} config={headerConfig} />);
  const nameText = getByText(/First Last/i);
  expect(nameText).toHaveTextContent(headerConfig.name);
});
