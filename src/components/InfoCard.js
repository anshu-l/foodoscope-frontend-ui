import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export default function InfoCard( {icon, name, content} ) {
  return(
		<div className="transition ease-in-out duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-lg dark:shadow-black/50 p-6 border rounded-xl border-r-gray-200 dark:border-gray-700">
			<div className="md:flex md:items-start md:-mx-4">
				<span className="inline-block p-2 text-orange-500 bg-orange-100 rounded-xl md:mx-4 dark:text-white">
					<FontAwesomeIcon icon={icon} className="text-orange-500" size="2xl"/>
				</span>
				<div className="mt-4 md:mx-4 md:mt-0">
					<h1 className="text-xl font-medium text-gray-700 capitalize dark:text-white">
						{name}
					</h1>
					<p className="mt-3 text-gray-500 dark:text-gray-300">
						{content}
					</p>
				</div>
			</div>
		</div>
  )
}