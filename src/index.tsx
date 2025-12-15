import { createRoot } from 'react-dom/client';
import { StrictMode, CSSProperties, useState } from 'react';
import clsx from 'clsx';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import { defaultArticleState, OptionType } from './constants/articleProps';
import { StateOptions } from './components/article-params-form/ArticleParamsForm';

import './styles/index.scss';
import styles from './styles/index.module.scss';

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

export type FormProps = {
	handler: handler;
	bgColor: OptionType;
};

export type handler = (option: StateOptions) => void;

const App = () => {

	const handleChange = (option: StateOptions) => {
		setState({
			...state,
			...option,
		});
	};

	const [state, setState] = useState<FormProps>({
		handler: handleChange,
		bgColor: defaultArticleState.backgroundColor,
	});

	return (
		<main
			className={clsx(styles.main)}
			style={
				{
					'--font-family': defaultArticleState.fontFamilyOption.value,
					'--font-size': defaultArticleState.fontSizeOption.value,
					'--font-color': defaultArticleState.fontColor.value,
					'--container-width': defaultArticleState.contentWidth.value,
					'--bg-color': state.bgColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm bgColor={state.bgColor} handler={handleChange}/>
			<Article />
		</main>
	);
};

root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
