import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { ArticleQueryParams, getArticleDetailAPI, getArticleListAPI } from '@/services/article';
import { enabledWithTenant, tenantKey } from '@/utils/tenant';

/**
 * Query - 社区资讯列表无限滚动
 */
export const useArticleList = (params: Partial<Omit<ArticleQueryParams, 'pageNum'>> = {}) => {
	const query = useInfiniteQuery({
		queryKey: [...tenantKey(), 'article', 'list', params],
		queryFn: ({ pageParam = 1 }) =>
			getArticleListAPI({
				...params,
				pageNum: pageParam,
				pageSize: params.pageSize || 10,
			}),
		getNextPageParam: (lastPage) => (lastPage.page < lastPage.totalPage ? lastPage.page + 1 : undefined),
		enabled: enabledWithTenant(),
	});
	const list = query.data?.pages.flatMap((page) => page.list || []) ?? [];
	return { ...query, list };
};

/**
 * Query - 社区资讯详情
 */
export const useArticleDetail = (id: string | number) => {
	return useQuery({
		queryKey: [...tenantKey(), 'article', 'detail', id],
		queryFn: () => getArticleDetailAPI(id),
		enabled: enabledWithTenant(!!id),
	});
};

/**
 * Query - 文章列表无限滚动（提审专用）
 */
export const useAuditArticleList = (pageSize = 10) => {
	const query = useInfiniteQuery({
		queryKey: ['article', 'list'],
		queryFn: ({ pageParam = 1 }) => getArticleListAPI({ pageNum: pageParam, pageSize }),
		getNextPageParam: (lastPage) => {
			return lastPage.page < lastPage.totalPage ? lastPage.page + 1 : undefined;
		},
	});
	const list = query.data?.pages.flatMap((page) => page.list || []) ?? [];
	return { ...query, list };
};
