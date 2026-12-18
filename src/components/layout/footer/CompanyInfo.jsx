const CompanyInfo = ({ name, designerName }) => {
    return (
        <div className="row">
            <div className="col-12">
                <h5>{name}</h5>
                <p>Diseño de indumentaria de autor por {designerName}.</p>
            </div>
        </div>
    );
};
export default CompanyInfo;